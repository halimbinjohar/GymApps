import { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

import { authErrorMessage } from '../auth';
import { auth } from '../firebase';
import GoogleButton from './GoogleButton';

export default function GoogleSignInButton({ disabled }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function onPress() {
    if (disabled || busy || !auth) return;
    setBusy(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err) {
      const message = authErrorMessage(err);
      if (message) setError(message);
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
