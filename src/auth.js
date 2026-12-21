import {
  createUserWithEmailAndPassword,
  deleteUser,
  getAdditionalUserInfo,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

import { Platform } from 'react-native';

import { auth } from './firebase';
import { googleWebClientId } from './firebaseConfig';
import { markFirstSession } from './homeMode';
import {
  flushPendingWrites,
  removeLocalUserData,
  removeRemoteUserData,
  restoreRemoteUserData,
} from './userData';

function usesGoogle(user) {
  return user.providerData.some((provider) => provider.providerId === 'google.com');
}

async function reauthenticateGoogle(user) {
  if (Platform.OS === 'web') {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await reauthenticateWithPopup(user, provider);
    return;
  }

  const { GoogleSignin } = require('@react-native-google-signin/google-signin');
  GoogleSignin.configure({ webClientId: googleWebClientId });
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

  let idToken = null;
  try {
    const silent = await GoogleSignin.signInSilently();
    const sameAccount =
      silent.type === 'success' &&
      silent.data?.user?.email?.toLowerCase() === user.email?.toLowerCase();
    if (sameAccount) idToken = silent.data?.idToken;
  } catch {
    idToken = null;
  }

  if (!idToken) {
    const response = await GoogleSignin.signIn();
    if (response.type === 'cancelled') {
      const error = new Error('Google sign-in was cancelled.');
      error.code = 'auth/popup-closed-by-user';
      throw error;
    }
    idToken = response.data?.idToken;
  }
  if (!idToken) {
    throw new Error('Google did not return a sign-in token.');
  }
  await reauthenticateWithCredential(user, GoogleAuthProvider.credential(idToken));
}

export async function register({ name, email, password }) {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await markFirstSession(credential.user.uid);
  const displayName = name.trim();
  if (displayName) {
    await updateProfile(credential.user, { displayName });
  }
  return credential.user;
}

export async function login({ email, password }) {
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function loginWithGoogleIdToken(idToken) {
  const credential = GoogleAuthProvider.credential(idToken);
  const result = await signInWithCredential(auth, credential);
  const info = getAdditionalUserInfo(result);
  if (info?.isNewUser) {
    await markFirstSession(result.user.uid);
  }
  return result.user;
}

export async function logout() {
  await flushPendingWrites();
  await signOut(auth);
}

export async function deleteAccount() {
  const user = auth?.currentUser;
  if (!user) return;
  const uid = user.uid;
  if (usesGoogle(user)) {
    await reauthenticateGoogle(user);
  }
  const backup = await removeRemoteUserData(uid);
  try {
    await deleteUser(user);
  } catch (error) {
    await restoreRemoteUserData(uid, backup);
    throw error;
  }
  await removeLocalUserData(uid);
}

export function authErrorMessage(error) {
  switch (error?.code) {
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'That email or password is wrong.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Use at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Check your connection and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return '';
    case 'auth/popup-blocked':
      return 'Allow the Google window, then try again.';
    case 'auth/account-exists-with-different-credential':
      return 'That email already uses a different sign-in method.';
    case 'auth/requires-recent-login':
      return 'Sign out, sign in again, then delete the account.';
    default:
      return 'Something went wrong. Try again.';
  }
}
