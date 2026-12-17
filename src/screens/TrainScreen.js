import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatWeight, PLAN } from '../plan';
import { ui } from '../theme';

export default function TrainScreen({ today, unit, rest, onLeave }) {
  const routine = PLAN[today.getDay()];
  const weight = formatWeight(52, unit);

  return (
    <View>
      <Pressable accessibilityRole="button" onPress={onLeave} style={ui.backButton}>
        <Text style={ui.backText}>Leave</Text>
      </Pressable>
      <Text style={ui.cardKicker}>{routine}</Text>
      {routine === 'Pull' ? (
        <>
          <Text style={ui.cardTitle}>Lat pulldown</Text>
          <View style={ui.metaRow}>
            <Text style={ui.metaLabel}>Last time</Text>
            <Text style={ui.metaValue}>{weight} × 10</Text>
          </View>
          <View style={styles.setRow}>
            <Text style={styles.setIndex}>Set 1</Text>
            <Text style={styles.setDetail}>{weight} × 10</Text>
            <Text style={styles.setState}>Ticked</Text>
          </View>
          <View style={styles.setRow}>
            <Text style={styles.setIndex}>Set 2</Text>
            <Text style={styles.setDetail}>{weight} ×</Text>
            <Text style={styles.setState}>Open</Text>
          </View>
          <Text style={ui.bodyCopy}>Tick starts the {rest} s rest. The tab bar stays hidden until you leave.</Text>
        </>
      ) : (
        <>
          <Text style={ui.cardTitle}>{routine}</Text>
          <Text style={ui.bodyCopy}>One exercise at a time. The chart names the open exercise for Pull.</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginTop: 10,
  },
  setIndex: {
    color: '#8e8e93',
    fontSize: 15,
    width: 56,
  },
  setDetail: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
    flex: 1,
  },
  setState: {
    color: '#FFEE00',
    fontSize: 13,
    fontWeight: '600',
  },
});
