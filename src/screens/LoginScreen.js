import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { authErrorMessage, login } from '../auth';
import GoogleSignInButton from '../components/GoogleSignInButton';
import { firebaseInitError, isFirebaseConfigured } from '../firebase';
import { ui } from '../theme';
import { authStyles as styles } from '../authStyles';

export default function LoginScreen({ onCreateAccount }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const ready = isFirebaseConfigured && !firebaseInitError;

  async function handleLogin() {
    if (!ready || busy) return;
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await login({ email, password });
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View>
      <Text style={styles.greeting}>Hello,</Text>
      <Text style={ui.screenTitle}>Sign in</Text>
      <Text style={styles.notice}>The week is already planned. Open the log and train the day that is yours.</Text>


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
          placeholder="Password"
          placeholderTextColor="#8e8e93"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="password"
          autoComplete="password"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {firebaseInitError ? <Text style={styles.error}>Firebase did not start. Check the keys.</Text> : null}

        <Pressable
          accessibilityRole="button"
          disabled={!ready || busy}
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.button,
            (!ready || busy) && styles.buttonDisabled,
            pressed && ready && !busy && ui.pressed,
          ]}
        >
          <Text style={styles.buttonText}>{busy ? 'Signing in…' : 'Sign in'}</Text>
        </Pressable>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>New here? </Text>
        <Pressable accessibilityRole="button" onPress={onCreateAccount}>
          <Text style={styles.switchLink}>Create an account</Text>
        </Pressable>
      </View>
    </View>
  );
}
