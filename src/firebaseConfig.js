// Paste the web app config from Firebase Console → Project settings → Your apps.
export const firebaseConfig = {
  apiKey: 'AIzaSyAxaXaUQwW24upoY5oHJjTSk9AgEQmm44g',
  authDomain: 'gymapps-261216.firebaseapp.com',
  projectId: 'gymapps-261216',
  storageBucket: 'gymapps-261216.firebasestorage.app',
  messagingSenderId: '903072576023',
  appId: '1:903072576023:android:4c53622e1e64a74678e252',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

// Web client ID from Firebase Console → Authentication → Sign-in method → Google.
// The browser sign-in uses the Firebase project. A phone needs this id.
export const googleWebClientId = '903072576023-apoba9o8eb6aeu3f9ojsier6mjlcakjb.apps.googleusercontent.com';
