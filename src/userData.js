import AsyncStorage from '@react-native-async-storage/async-storage';
import { get, getDatabase, ref, remove, update } from 'firebase/database';
import { AppState } from 'react-native';

import { app } from './firebase';
import { firebaseConfig } from './firebaseConfig';

const SAVE_DELAY_MS = 800;
const READ_TIMEOUT_MS = 5000;
const INVALID_KEY = /[.#$/[\]]/;

const LEGACY_PROFILE_KEY = (uid) => `gymapps:profile:${uid}`;
const FIELDS_KEY = (uid) => `gymapps:profileFields:${uid}`;
const PHOTO_KEY = (uid) => `gymapps:photo:${uid}`;
const DIRTY_KEY = (uid) => `gymapps:unsynced:${uid}`;
const FIRST_SESSION_KEY = (uid) => `gymapps:firstSession:${uid}`;
const PLAN_KEY = (uid) => `gymapps:weekPlan:${uid}`;
const PLAN_DIRTY_KEY = (uid) => `gymapps:weekPlanUnsynced:${uid}`;

let database = null;
if (app && firebaseConfig.databaseURL) {
  try {
    database = getDatabase(app, firebaseConfig.databaseURL);
  } catch {
    database = null;
  }
}

const users = new Map();
const localWrites = new Map();

function stateFor(uid) {
  if (!users.has(uid)) {
    users.set(uid, {
      desired: null,
      synced: null,
      timer: null,
      writing: null,
      revision: 0,
      deleted: false,
    });
  }
  return users.get(uid);
}

function userRef(uid, child) {
  return ref(database, child ? `users/${uid}/${child}` : `users/${uid}`);
}

function withTimeout(promise) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Database read timed out.')), READ_TIMEOUT_MS);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function parseObject(raw) {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function splitProfile(profile) {
  const fields = {};
  for (const [key, value] of Object.entries(profile || {})) {
    if (key === 'photo' || INVALID_KEY.test(key) || value === undefined) continue;
    if (value !== null && typeof value === 'object') continue;
    fields[key] = value;
  }
  const photo = typeof profile?.photo === 'string' && profile.photo ? profile.photo : null;
  return { fields, photo };
}

function joinProfile(fields, photo) {
  return { ...(fields || {}), photo: photo || null };
}

function sameValue(a, b) {
  return (a ?? null) === (b ?? null);
}

function changedPaths(desired, synced) {
  const changes = {};
  const keys = new Set([...Object.keys(desired.fields), ...Object.keys(synced?.fields || {})]);
  for (const key of keys) {
    const next = desired.fields[key] ?? null;
    const previous = synced?.fields?.[key] ?? null;
    if (!synced || !sameValue(next, previous)) changes[`profile/${key}`] = next;
  }
  if (!synced || !sameValue(desired.photo, synced.photo)) {
    if (desired.photo || synced?.photo) changes.photo = desired.photo;
  }
  return changes;
}

function queueLocal(uid, task) {
  const previous = localWrites.get(uid) || Promise.resolve();
  const next = previous.then(task, task);
  localWrites.set(uid, next.catch(() => {}));
  return next;
}

async function readLocalProfile(uid) {
  const [legacyRaw, fieldsRaw, photoRaw, dirtyRaw] = await AsyncStorage.multiGet([
    LEGACY_PROFILE_KEY(uid),
    FIELDS_KEY(uid),
    PHOTO_KEY(uid),
    DIRTY_KEY(uid),
  ]).then((entries) => entries.map(([, value]) => value));

  const legacy = parseObject(legacyRaw);
  const fields = parseObject(fieldsRaw);
  if (!legacy && !fields && photoRaw == null) return { profile: null, dirty: dirtyRaw === '1' };

  const merged = { ...(legacy || {}), ...(fields || {}) };
  const photo = photoRaw == null ? legacy?.photo : photoRaw;
  return {
    profile: joinProfile(splitProfile(merged).fields, typeof photo === 'string' ? photo : null),
    dirty: dirtyRaw === '1',
  };
}

function writeLocalProfile(uid, split, { dirty }) {
  return queueLocal(uid, async () => {
    const entries = [[FIELDS_KEY(uid), JSON.stringify(split.fields)]];
    const storedPhoto = await AsyncStorage.getItem(PHOTO_KEY(uid));
    const nextPhoto = split.photo || '';
    if (storedPhoto !== nextPhoto) entries.push([PHOTO_KEY(uid), nextPhoto]);
    if (dirty) entries.push([DIRTY_KEY(uid), '1']);
    await AsyncStorage.multiSet(entries);
  });
}

async function readRemoteProfile(uid) {
  const [profileSnap, photoSnap] = await withTimeout(
    Promise.all([get(userRef(uid, 'profile')), get(userRef(uid, 'photo'))]),
  );
  const fields = profileSnap.exists() ? profileSnap.val() : null;
  const storedFields = fields && typeof fields === 'object' ? fields : {};
  const photo = photoSnap.exists() ? photoSnap.val() : storedFields.photo;
  if (!fields && !photoSnap.exists()) return null;
  return joinProfile(splitProfile(storedFields).fields, typeof photo === 'string' ? photo : null);
}

async function writeRemote(uid, changes) {
  if (!database || Object.keys(changes).length === 0) return;
  await update(userRef(uid), changes);
}

async function flushUser(uid) {
  const state = stateFor(uid);
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
  if (state.writing) {
    await state.writing.catch(() => {});
  }
  if (state.deleted || !state.desired || !database) return;

  const desired = state.desired;
  const revision = state.revision;
  const changes = changedPaths(desired, state.synced);
  if (Object.keys(changes).length === 0) {
    if (revision === state.revision) {
      await queueLocal(uid, () => AsyncStorage.removeItem(DIRTY_KEY(uid))).catch(() => {});
    }
    return;
  }

  state.writing = writeRemote(uid, changes)
    .then(async () => {
      state.synced = desired;
      if (revision === state.revision) {
        await queueLocal(uid, () => AsyncStorage.removeItem(DIRTY_KEY(uid))).catch(() => {});
      }
    })
    .finally(() => {
      state.writing = null;
    });
  await state.writing.catch(() => {});
}

function scheduleFlush(uid) {
  const state = stateFor(uid);
  if (state.timer) clearTimeout(state.timer);
  state.timer = setTimeout(() => {
    state.timer = null;
    flushUser(uid);
  }, SAVE_DELAY_MS);
}

export async function flushPendingWrites() {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(resolve, 3000);
  });
  await Promise.race([Promise.all([...users.keys()].map((uid) => flushUser(uid))), timeout]);
  clearTimeout(timer);
}

export async function loadUserProfile(uid) {
  const state = stateFor(uid);
  state.deleted = false;
  const local = await readLocalProfile(uid).catch(() => ({ profile: null, dirty: false }));

  let remote = null;
  let remoteRead = false;
  if (database) {
    try {
      remote = await readRemoteProfile(uid);
      remoteRead = true;
    } catch {
      remote = null;
    }
  }

  let profile;
  let upload = false;
  if (local.profile && (local.dirty || !remoteRead || !remote)) {
    profile = local.profile;
    upload = remoteRead && (local.dirty || !remote);
  } else if (remote) {
    profile = remote;
  } else {
    profile = local.profile;
  }

  const split = splitProfile(profile || {});
  state.desired = profile ? split : null;
  state.synced = remote ? splitProfile(remote) : remoteRead ? { fields: {}, photo: null } : null;
  state.revision += 1;

  if (profile) {
    await writeLocalProfile(uid, split, { dirty: upload || local.dirty }).catch(() => {});
  }
  if (upload && profile) scheduleFlush(uid);
  return profile;
}

export function saveUserProfile(uid, profile) {
  if (!uid) return Promise.resolve();
  const state = stateFor(uid);
  if (state.deleted) return Promise.resolve();

  const split = splitProfile(profile);
  state.desired = split;
  state.revision += 1;
  const localWrite = writeLocalProfile(uid, split, { dirty: true }).catch(() => {});
  if (database) scheduleFlush(uid);
  return localWrite;
}

export async function loadUserPlan(uid) {
  if (!uid) return null;
  const [localRaw, dirtyRaw] = await AsyncStorage.multiGet([PLAN_KEY(uid), PLAN_DIRTY_KEY(uid)])
    .then((entries) => entries.map(([, value]) => value))
    .catch(() => [null, null]);
  const local = parseObject(localRaw);

  if (!database) return local;
  try {
    const snapshot = await withTimeout(get(userRef(uid, 'plan')));
    const remote = snapshot.exists() ? snapshot.val() : null;
    if (local && (dirtyRaw === '1' || remote == null)) {
      try {
        await update(userRef(uid, 'plan'), local);
        await AsyncStorage.setItem(PLAN_DIRTY_KEY(uid), '0');
      } catch {
      }
      return local;
    }
    if (remote && typeof remote === 'object') {
      await AsyncStorage.multiSet([
        [PLAN_KEY(uid), JSON.stringify(remote)],
        [PLAN_DIRTY_KEY(uid), '0'],
      ]).catch(() => {});
      return remote;
    }
    return local;
  } catch {
    return local;
  }
}

export async function saveUserPlan(uid, plan) {
  if (!uid) return;
  const stored = {};
  for (let day = 0; day <= 6; day += 1) stored[day] = plan[day] || 'Rest';
  await AsyncStorage.multiSet([
    [PLAN_KEY(uid), JSON.stringify(stored)],
    [PLAN_DIRTY_KEY(uid), '1'],
  ]).catch(() => {});
  if (!database) return;
  try {
    await update(userRef(uid, 'plan'), stored);
    await AsyncStorage.setItem(PLAN_DIRTY_KEY(uid), '0');
  } catch {
  }
}

export async function markRemoteFirstSession(uid) {
  if (!uid || !database) return;
  try {
    await update(userRef(uid, 'meta'), { firstSession: true });
  } catch {
  }
}

export async function readRemoteFirstSession(uid) {
  if (!uid || !database) return false;
  try {
    const snapshot = await withTimeout(get(userRef(uid, 'meta/firstSession')));
    return snapshot.val() === true;
  } catch {
    return false;
  }
}

export async function removeRemoteUserData(uid) {
  if (!uid) return null;
  const state = stateFor(uid);
  await flushUser(uid);
  state.deleted = true;
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
  if (!database) return null;

  let snapshot = null;
  try {
    snapshot = (await withTimeout(get(userRef(uid)))).val();
    await remove(userRef(uid));
  } catch {
    state.deleted = false;
    return null;
  }
  return { uid, snapshot };
}

export async function restoreRemoteUserData(uid, backup) {
  stateFor(uid).deleted = false;
  if (!backup) return;
  if (database && backup.snapshot != null) {
    try {
      await update(userRef(backup.uid), backup.snapshot);
    } catch {
    }
  }
}

export async function removeLocalUserData(uid) {
  if (!uid) return;
  await queueLocal(uid, () =>
    AsyncStorage.multiRemove([
      LEGACY_PROFILE_KEY(uid),
      FIELDS_KEY(uid),
      PHOTO_KEY(uid),
      DIRTY_KEY(uid),
      FIRST_SESSION_KEY(uid),
      PLAN_KEY(uid),
      PLAN_DIRTY_KEY(uid),
    ]),
  ).catch(() => {});
  users.delete(uid);
}

AppState.addEventListener('change', (next) => {
  if (next !== 'active') flushPendingWrites();
});
