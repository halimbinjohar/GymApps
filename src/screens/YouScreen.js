import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { authErrorMessage, logout } from '../auth';
import { ui } from '../theme';

export default function YouScreen({ name, setName, email, unit, setUnit, rest, setRest }) {
  const [signOutError, setSignOutError] = useState('');

  async function handleSignOut() {
    setSignOutError('');
    try {
      await logout();
    } catch (error) {
      setSignOutError(authErrorMessage(error));
    }
  }

  return (
    <View>
      <Text style={ui.screenTitle}>You</Text>
      <Text style={ui.screenLead}>{email || 'Settings the rest of the app reads.'}</Text>

      <Text style={styles.fieldLabel}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholder="Your name"
        placeholderTextColor="#8e8e93"
        autoCorrect={false}
      />

      <Text style={styles.fieldLabel}>Unit</Text>
      <View style={styles.segment}>
        {['kg', 'lb'].map((option) => {
          const selected = unit === option;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setUnit(option)}
              style={[styles.segmentItem, selected && styles.segmentItemOn]}
            >
              <Text style={[styles.segmentText, selected && styles.segmentTextOn]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.fieldLabel}>Default rest</Text>
      <View style={styles.restRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Shorter rest"
          onPress={() => setRest((seconds) => Math.max(15, seconds - 15))}
          style={styles.stepButton}
        >
          <Text style={styles.stepButtonText}>−</Text>
        </Pressable>
        <Text style={styles.restValue}>{rest} s</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Longer rest"
          onPress={() => setRest((seconds) => Math.min(300, seconds + 15))}
          style={styles.stepButton}
        >
          <Text style={styles.stepButtonText}>+</Text>
        </Pressable>
      </View>
      <Text style={ui.bodyCopy}>Starts when a set is ticked.</Text>

      {signOutError ? <Text style={styles.signOutError}>{signOutError}</Text> : null}
      <Pressable
        accessibilityRole="button"
        onPress={handleSignOut}
        style={({ pressed }) => [styles.signOut, pressed && ui.pressed]}
      >
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fieldLabel: {
    color: '#8e8e93',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#1c1c1e',
    color: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 17,
    marginBottom: 16,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  segmentItem: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  segmentItemOn: {
    backgroundColor: '#FFEE00',
  },
  segmentText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  segmentTextOn: {
    color: '#000000',
  },
  restRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  stepButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: {
    color: '#FFEE00',
    fontSize: 28,
    lineHeight: 30,
  },
  restValue: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
  },
  signOut: {
    marginTop: 28,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFEE00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: {
    color: '#FFEE00',
    fontSize: 17,
    fontWeight: '700',
  },
  signOutError: {
    color: '#ff453a',
    fontSize: 15,
    marginTop: 16,
  },
});
