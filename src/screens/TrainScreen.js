import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatWeight } from '../plan';
import { ui } from '../theme';

export default function TrainScreen({ today, unit, rest, firstSession, plan, onLeave }) {
  const routine = plan[today.getDay()];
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
          {firstSession ? null : (
            <View style={ui.metaRow}>
              <Text style={ui.metaLabel}>Last time</Text>
              <Text style={ui.metaValue}>{weight} × 10</Text>
            </View>
          )}
          {(firstSession
            ? [{ label: 'Set 1', detail: `${weight} ×`, state: 'Open' }]
            : [
                { label: 'Set 1', detail: `${weight} × 10`, state: 'Ticked' },
                { label: 'Set 2', detail: `${weight} ×`, state: 'Open' },
              ]
          ).map((set) => (
            <View key={set.label} style={styles.setRow}>
              <Text style={styles.setIndex}>{set.label}</Text>
              <Text style={styles.setDetail}>{set.detail}</Text>
              <Text style={styles.setState}>{set.state}</Text>
            </View>
          ))}
          <Text style={ui.bodyCopy}>
            {firstSession
              ? `Your first sets start here. Tick will use the ${rest} s rest. The tab bar stays hidden until you leave.`
              : `Tick starts the ${rest} s rest. The tab bar stays hidden until you leave.`}
          </Text>
        </>
      ) : (
        <>
          <Text style={ui.cardTitle}>{routine}</Text>
          <Text style={ui.bodyCopy}>
            {firstSession
              ? 'Your first session. One exercise at a time — the open lift will show here for Pull.'
              : 'One exercise at a time. The chart names the open exercise for Pull.'}
          </Text>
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
