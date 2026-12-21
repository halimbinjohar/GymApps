import { useEffect, useState } from 'react';
import { Alert, Image, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { authErrorMessage, logout } from '../auth';
import * as ImagePicker from 'expo-image-picker';

import {
  displayToLengthCm,
  displayToWeightKg,
  lengthToDisplay,
  lengthUnit,
  weightToDisplay,
} from '../profile';
import { ui } from '../theme';

const MAX_PHOTO_CHARS = 1500000;
const defaultAvatar = require('../../assets/personprofile.jpg');

async function shrinkOnWeb(uri) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return null;
  return new Promise((resolve) => {
    const image = new window.Image();
    image.onload = () => {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext('2d');
      const side = Math.min(image.width, image.height);
      const sx = (image.width - side) / 2;
      const sy = (image.height - side) / 2;
      context.drawImage(image, sx, sy, side, side, 0, 0, size, size);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    image.onerror = () => resolve(null);
    image.src = uri;
  });
}

function MeasurementField({ label, value, suffix, onChangeText, placeholder }) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.measureRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          style={[styles.input, styles.measureInput]}
          placeholder={placeholder}
          placeholderTextColor="#8e8e93"
          keyboardType="decimal-pad"
          accessibilityLabel={label}
        />
        <Text style={styles.suffix}>{suffix}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen({
  name,
  setName,
  email,
  unit,
  setUnit,
  rest,
  setRest,
  profile,
  setProfile,
  accountPhoto,
  onDeleteAccount,
}) {
  const [signOutError, setSignOutError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [bodyWeight, setBodyWeight] = useState(() => weightToDisplay(profile.bodyWeightKg, unit));
  const [height, setHeight] = useState(() => lengthToDisplay(profile.heightCm, unit));
  const [waist, setWaist] = useState(() => lengthToDisplay(profile.waistCm, unit));
  const [abdomen, setAbdomen] = useState(() =>
    lengthToDisplay(profile.abdomenCm, unit),
  );
  const [neck, setNeck] = useState(() => lengthToDisplay(profile.neckCm, unit));
  const [hip, setHip] = useState(() => lengthToDisplay(profile.hipCm, unit));
  const [age, setAge] = useState(() => (profile.age == null ? '' : String(profile.age)));

  useEffect(() => {
    setBodyWeight(weightToDisplay(profile.bodyWeightKg, unit));
    setHeight(lengthToDisplay(profile.heightCm, unit));
    setWaist(lengthToDisplay(profile.waistCm, unit));
    setAbdomen(lengthToDisplay(profile.abdomenCm, unit));
    setNeck(lengthToDisplay(profile.neckCm, unit));
    setHip(lengthToDisplay(profile.hipCm, unit));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  async function handleSignOut() {
    setSignOutError('');
    try {
      await logout();
    } catch (error) {
      setSignOutError(authErrorMessage(error));
    }
  }

  async function handleDeleteAccount() {
    setSignOutError('');
    setDeleting(true);
    try {
      await onDeleteAccount();
    } catch (error) {
      const message = authErrorMessage(error);
      if (message) setSignOutError(message);
    } finally {
      setDeleting(false);
    }
  }

  function confirmDeleteAccount() {
    Alert.alert(
      'Delete account',
      'This permanently deletes your account and the profile saved on this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: handleDeleteAccount },
      ],
    );
  }

  async function pickPhoto() {
    setPhotoError('');
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
      });
      if (result.canceled || !result.assets?.length) return;
      const asset = result.assets[0];
      let uri = asset.base64 ? `data:image/jpeg;base64,${asset.base64}` : asset.uri;
      const shrunk = await shrinkOnWeb(uri);
      if (shrunk) uri = shrunk;
      if (uri.length > MAX_PHOTO_CHARS) {
        setPhotoError('That photo is too large. Choose a smaller image.');
        return;
      }
      setProfile((current) => ({ ...current, photo: uri }));
    } catch {
      setPhotoError('Could not open your photos. Try again.');
    }
  }

  const photoSource = profile.photo
    ? { uri: profile.photo }
    : accountPhoto
      ? { uri: accountPhoto }
      : defaultAvatar;

  return (
    <View style={ui.view}>
      <Text style={ui.screenTitle}>Your profile</Text>
      <Text style={ui.screenLead}>{email || 'Settings the rest of the app reads.'}</Text>
      <View style={styles.photoRow}>
        <Image source={photoSource} style={styles.avatar} accessibilityLabel="Profile image" />
        <View style={styles.photoActions}>
          <Pressable
            accessibilityRole="button"
            onPress={pickPhoto}
            style={({ pressed }) => [styles.photoButton, pressed && ui.pressed]}
          >
            <Text style={styles.photoButtonText}>Change photo</Text>
          </Pressable>
          {profile.photo ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setProfile((current) => ({ ...current, photo: null }))}
              style={({ pressed }) => [styles.photoButton, pressed && ui.pressed]}
            >
              <Text style={styles.photoButtonText}>Remove photo</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
      {photoError ? <Text style={styles.signOutError}>{photoError}</Text> : null}

      <Text style={styles.fieldLabel}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholder="Your name"
        placeholderTextColor="#8e8e93"
        autoCorrect={false}
        accessibilityLabel="Name"
      />
      <Text style={styles.fieldLabel}>Age</Text>
      <TextInput
        value={age}
        onChangeText={(text) => {
          const digits = text.replace(/[^0-9]/g, '');
          setAge(digits);
          const value = Number(digits);
          setProfile((current) => ({ ...current, age: digits && value > 0 ? value : null }));
        }}
        style={styles.input}
        placeholder="Age"
        placeholderTextColor="#8e8e93"
        keyboardType="number-pad"
        accessibilityLabel="Age"
      />

      <Text style={styles.fieldLabel}>Gender</Text>
      <View style={styles.segment}>
        {[
          { value: 'male', label: 'Male' },
          { value: 'female', label: 'Female' },
        ].map(({ value, label }) => {
          const selected = profile.gender === value;
          return (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => {
                if (
                  value === 'male' &&
                  profile.abdomenCm == null &&
                  profile.waistCm != null
                ) {
                  setAbdomen(lengthToDisplay(profile.waistCm, unit));
                  setProfile((current) => ({
                    ...current,
                    gender: value,
                    abdomenCm: current.waistCm,
                    waistCm: null,
                  }));
                  return;
                }
                setProfile((current) => ({ ...current, gender: value }));
              }}
              style={[styles.segmentItem, selected && styles.segmentItemOn]}
            >
              <Text style={[styles.segmentText, selected && styles.segmentTextOn]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.section}>Body</Text>
      <MeasurementField
        label="Body weight"
        value={bodyWeight}
        suffix={unit}
        onChangeText={(text) => {
          setBodyWeight(text);
          setProfile((current) => ({ ...current, bodyWeightKg: displayToWeightKg(text, unit) }));
        }}
        placeholder="Body weight"
      />
      <MeasurementField
        label="Height"
        value={height}
        suffix={lengthUnit(unit)}
        onChangeText={(text) => {
          setHeight(text);
          setProfile((current) => ({ ...current, heightCm: displayToLengthCm(text, unit) }));
        }}
        placeholder="Height"
      />
      {profile.gender === 'male' ? (
        <MeasurementField
          label="Abdomen"
          value={abdomen}
          suffix={lengthUnit(unit)}
          onChangeText={(text) => {
            setAbdomen(text);
            setProfile((current) => ({ ...current, abdomenCm: displayToLengthCm(text, unit) }));
          }}
          placeholder="Abdomen"
        />
      ) : (
        <MeasurementField
          label="Waist"
          value={waist}
          suffix={lengthUnit(unit)}
          onChangeText={(text) => {
            setWaist(text);
            setProfile((current) => ({ ...current, waistCm: displayToLengthCm(text, unit) }));
          }}
          placeholder="Waist"
        />
      )}
      <MeasurementField
        label="Neck"
        value={neck}
        suffix={lengthUnit(unit)}
        onChangeText={(text) => {
          setNeck(text);
          setProfile((current) => ({ ...current, neckCm: displayToLengthCm(text, unit) }));
        }}
        placeholder="Neck"
      />
      {profile.gender === 'female' ? (
        <MeasurementField
          label="Hips"
          value={hip}
          suffix={lengthUnit(unit)}
          onChangeText={(text) => {
            setHip(text);
            setProfile((current) => ({ ...current, hipCm: displayToLengthCm(text, unit) }));
          }}
          placeholder="Hips"
        />
      ) : null}
      <Text style={styles.unitHint}>
        {profile.gender === 'female'
          ? 'US Navy body fat for women uses height, neck, natural waist, and hips. Measure the natural waist at its narrowest point.'
          : 'US Navy body fat for men uses height, neck, and abdomen. Measure the abdomen across the navel.'}
      </Text>

      <Text style={styles.section}>Training</Text>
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
      <Text style={styles.unitHint}>
        Unit changes lifted weights and body measurements.
      </Text>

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
      <Pressable
        accessibilityRole="button"
        disabled={deleting}
        onPress={confirmDeleteAccount}
        style={({ pressed }) => [styles.signOut, styles.deleteAccount, pressed && ui.pressed]}
      >
        <Text style={[styles.signOutText, styles.deleteAccountText]}>Delete account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 12,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#1c1c1e',
  },
  photoActions: {
    flex: 1,
    marginLeft: 16,
    gap: 8,
  },
  photoButton: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoButtonText: {
    color: '#FFEE00',
    fontSize: 16,
    fontWeight: '600',
  },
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
  measureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  measureInput: {
    flex: 1,
  },
  suffix: {
    color: '#8e8e93',
    fontSize: 17,
    fontWeight: '600',
    width: 40,
    marginLeft: 12,
    marginBottom: 16,
  },
  goalWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  goalItem: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    padding: 4,
    marginBottom: 8,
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
  unitHint: {
    color: '#888888',
    fontSize: 15,
    lineHeight: 18,
    marginBottom: 8,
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
  deleteAccount: {
    marginTop: 12,
    borderColor: '#ff453a',
  },
  deleteAccountText: {
    color: '#ff453a',
  },
  signOutError: {
    color: '#ff453a',
    fontSize: 15,
    marginTop: 8,
    marginBottom: 8,
  },
});
