import { Image, Pressable, Text } from 'react-native';

import { ui } from '../theme';
import { authStyles as styles } from '../authStyles';

export default function GoogleButton({ label = 'Continue with Google', disabled, onPress, error }) {
  return (
    <>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.googleButton,
          disabled && styles.buttonDisabled,
          pressed && !disabled && ui.pressed,
        ]}
      >
        <Image source={require('../../assets/google-logo.png')} style={styles.googleLogo} />
        <Text style={styles.googleButtonText}>{label}</Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </>
  );
}
