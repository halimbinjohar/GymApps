import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { authErrorMessage, register } from '../auth';
import GoogleSignInButton from '../components/GoogleSignInButton';
import { firebaseInitError, isFirebaseConfigured } from '../firebase';
import { ui } from '../theme';
import { authStyles as styles } from '../authStyles';

export default function RegisterScreen({ onSignIn, onRegistered }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const ready = isFirebaseConfigured && !firebaseInitError;

  async function handleRegister() {
    if (!ready || busy) return;
    const displayName = name.trim();
    if (!displayName) {
      setError('Enter your name.');
      return;
    }
    if (!email.trim() || !password) {
      setError('Enter an email and a password.');
      return;
    }
    if (password.length < 6) {
      setError('Use at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Those passwords do not match.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await register({ name: displayName, email, password });
      onRegistered(displayName);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View>
      <Text style={styles.kicker}>First session</Text>
      <Text style={styles.greeting}>Hello,</Text>
      <Text style={ui.screenTitle}>Create account</Text>
      {ready ? (
        <Text style={styles.notice}>
          Put your name on the log. After this, Start never asks which workout.
        </Text>
      ) : (
        <Text style={styles.notice}>
          Add your Firebase web app keys in src/firebaseConfig.js, then enable Email/Password sign-in
          in the Firebase console.
        </Text>
      )}

      <View style={styles.motiveRow}>
        <View style={styles.motive}>
          <Text style={styles.motiveMark}>01</Text>
          <Text style={styles.motiveText}>Show up</Text>
        </View>
        <View style={styles.motive}>
          <Text style={styles.motiveMark}>02</Text>
          <Text style={styles.motiveText}>Log sets</Text>
        </View>
        <View style={styles.motive}>
          <Text style={styles.motiveMark}>03</Text>
          <Text style={styles.motiveText}>Come back</Text>
        </View>
      </View>

      <View style={styles.formCard}>
        <GoogleSignInButton disabled={!ready || busy} />
        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.or}>or use email</Text>
          <View style={styles.orLine} />
        </View>

        <Text style={styles.fieldLabel}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholder="Your name"
          placeholderTextColor="#8e8e93"
          autoCorrect={false}
          textContentType="name"
          autoComplete="name"
        />

        <Text style={styles.fieldLabel}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholder="you@email.com"
          placeholderTextColor="#8e8e93"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          textContentType="emailAddress"
          autoComplete="email"
        />

        <Text style={styles.fieldLabel}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholder="At least 6 characters"
          placeholderTextColor="#8e8e93"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="newPassword"
          autoComplete="new-password"
        />

        <Text style={styles.fieldLabel}>Confirm password</Text>
        <TextInput
          value={confirm}
          onChangeText={setConfirm}
          style={styles.input}
          placeholder="Repeat the password"
          placeholderTextColor="#8e8e93"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="newPassword"
          autoComplete="new-password"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {firebaseInitError ? <Text style={styles.error}>Firebase did not start. Check the keys.</Text> : null}

        <Pressable
          accessibilityRole="button"
          disabled={!ready || busy}
          onPress={handleRegister}
          style={({ pressed }) => [
            styles.button,
            (!ready || busy) && styles.buttonDisabled,
            pressed && ready && !busy && ui.pressed,
          ]}
        >
          <Text style={styles.buttonText}>{busy ? 'Creating account…' : 'Start my log'}</Text>
        </Pressable>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Already training? </Text>
        <Pressable accessibilityRole="button" onPress={onSignIn}>
          <Text style={styles.switchLink}>Sign in</Text>
        </Pressable>
      </View>
    </View>
  );
}
