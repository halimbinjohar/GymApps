import { useState } from 'react';
import { NativeModules, TurboModuleRegistry } from 'react-native';

import { authErrorMessage, loginWithGoogleIdToken } from '../auth';
import { googleWebClientId } from '../firebaseConfig';
import GoogleButton from './GoogleButton';

const EXPO_GO_MESSAGE =
  'Google sign-in is not in Expo Go. Run npx expo run:android and open that build.';

let configured = false;

function googleSignInInstalled() {
  return Boolean(TurboModuleRegistry.get('RNGoogleSignin') || NativeModules.RNGoogleSignin);
}

export default function GoogleSignInButton({ disabled }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onPress() {
    if (disabled || busy) return;
    if (!googleWebClientId?.endsWith('.apps.googleusercontent.com')) {
      setError('Add the Web client ID from Firebase → Authentication → Google.');
      return;
    }

    if (!googleSignInInstalled()) {
      setError(EXPO_GO_MESSAGE);
      return;
    }

    setBusy(true);
    setError('');
    try {
      const { GoogleSignin } = require('@react-native-google-signin/google-signin');
      if (!configured) {
        GoogleSignin.configure({ webClientId: googleWebClientId });
        configured = true;
      }
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();
      if (response.type === 'cancelled') return;

      const idToken = response.data?.idToken;
      if (!idToken) {
        setError('Google did not return a sign-in token.');
        return;
      }
      await loginWithGoogleIdToken(idToken);
    } catch (err) {
      if (err?.code === 'SIGN_IN_CANCELLED' || err?.code === '-5') return;
      if (String(err?.message || '').includes('RNGoogleSignin')) {
        setError(EXPO_GO_MESSAGE);
        return;
      }
      if (err?.code === '10' || String(err?.message || '').includes('DEVELOPER_ERROR')) {
        setError(
          'In Firebase, open the Android app with package halimgym.com and add SHA-1 5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25. Then try Google sign-in again.',
        );
        return;
      }
      const message = authErrorMessage(err);
      setError(message || 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <GoogleButton
      label={busy ? 'Opening Google…' : 'Continue with Google'}
      disabled={disabled || busy}
      onPress={onPress}
      error={error}
    />
  );
}
