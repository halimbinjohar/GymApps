import { Pressable, StyleSheet, Text, View } from 'react-native';

import { addDays, DAY_NAMES, dayState, PLAN, startOfWeek } from '../plan';
import { ui } from '../theme';

export default function WeekPlanScreen({ today, finishedDates, onBack }) {
  const week = Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(today), index));

  return (
    <View>
      <Pressable accessibilityRole="button" onPress={onBack} style={ui.backButton}>
        <Text style={ui.backText}>‹ Today</Text>
      </Pressable>
      <Text style={ui.screenTitle}>Week plan</Text>
      <Text style={ui.screenLead}>Assigns the routine. It does not start a workout.</Text>
      {week.map((date) => {
        const routine = PLAN[date.getDay()];
        const state = dayState(date, today, finishedDates);
        return (
          <View key={date.toISOString()} style={styles.planRow}>
            <Text style={styles.planDay}>{DAY_NAMES[date.getDay()]}</Text>
            <Text style={styles.planRoutine}>{routine || 'Rest'}</Text>
            <Text style={styles.planState}>{state}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2c2c2e',
  },
  planDay: {
    color: '#ffffff',
    fontSize: 16,
    width: 112,
  },
  planRoutine: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  planState: {
    color: '#8e8e93',
    fontSize: 13,
    textTransform: 'lowercase',
  },
});
