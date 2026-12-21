import AsyncStorage from '@react-native-async-storage/async-storage';

import { startOfWeek } from './plan';
import { markRemoteFirstSession, readRemoteFirstSession } from './userData';

const FIRST_SESSION_KEY = (uid) => `gymapps:firstSession:${uid}`;

export async function markFirstSession(uid) {
  if (!uid) return;
  await AsyncStorage.setItem(FIRST_SESSION_KEY(uid), '1');
  await markRemoteFirstSession(uid);
}

export async function isFirstSession(uid) {
  if (!uid) return false;
  const value = await AsyncStorage.getItem(FIRST_SESSION_KEY(uid));
  if (value === '1') return true;
  return readRemoteFirstSession(uid);
}

export function demoFinishedDates(today) {
  const monday = startOfWeek(today);
  return monday < today ? [monday] : [];
}
