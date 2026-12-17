import { StyleSheet, View } from 'react-native';

export default function DayMark({ state }) {
  let mark = <View style={styles.restDot} />;
  if (state === 'upcoming' || state === 'missed') {
    mark = <View style={[styles.ring, state === 'missed' && styles.missedRing]} />;
  } else if (state === 'now' || state === 'done') {
    mark = <View style={[styles.filledDot, state === 'now' ? styles.nowDot : styles.doneDot]} />;
  }
  return <View style={styles.markSlot}>{mark}</View>;
}

const styles = StyleSheet.create({
  markSlot: {
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  doneDot: {
    backgroundColor: '#FFEE00',
  },
  nowDot: {
    backgroundColor: '#ff9f0a',
  },
  ring: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#aeaeb2',
  },
  missedRing: {
    borderColor: '#636366',
  },
  restDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#636366',
  },
});
