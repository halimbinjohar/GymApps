import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth } from 'firebase/auth';
import { Platform } from 'react-native';

import { firebaseConfig, isFirebaseConfigured } from './firebaseConfig';

function createAuth(app) {
  if (Platform.OS === 'web') return getAuth(app);

  const { getReactNativePersistence } = require('firebase/auth');
  if (typeof getReactNativePersistence !== 'function') return getAuth(app);

  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    if (error?.code === 'auth/already-initialized') return getAuth(app);
    throw error;
  }
}

let app = null;
let auth = null;
let firebaseInitError = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = createAuth(app);
  } catch (error) {
    firebaseInitError = error;
  }
}

export { app, auth, firebaseInitError, isFirebaseConfigured };
