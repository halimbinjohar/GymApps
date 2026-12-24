import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { addDays, DAY_NAMES, dayState, ROUTINES, startOfWeek } from '../plan';
import { ui } from '../theme';

export default function WeekPlanScreen({ today, finishedDates, plan, onChangePlan, onBack }) {
  const week = Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(today), index));
  const [changing, setChanging] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  function resetPlan() {
    onChangePlan({ 0: null, 1: null, 2: null, 3: null, 4: null, 5: null, 6: null });
    setChanging(false);
    setSelectedDay(null);
  }

  function chooseRoutine(routine) {
    if (selectedDay == null) return;
    onChangePlan({ ...plan, [selectedDay]: routine === 'Rest' ? null : routine });
    setChanging(false);
    setSelectedDay(null);
  }

  function toggleChange() {
    setChanging((open) => !open);
    setSelectedDay(null);
  }

  return (
    <View style={ui.view}>
      <Pressable accessibilityRole="button" onPress={onBack} style={ui.backButton}>
        <Text style={ui.backText}>‹ Today</Text>
      </Pressable>
      <Text style={ui.screenTitle}>Week plan</Text>
      <Text style={ui.screenLead}>Assigns the routine. It does not start a workout.</Text>
      {changing ? (
        <Text style={styles.hint}>
          {selectedDay == null
            ? 'Choose the day you want to change.'
            : `Choose the routine for ${DAY_NAMES[selectedDay]}.`}
        </Text>
      ) : null}
      {week.map((date) => {
        const day = date.getDay();
        const routine = plan[day];
        const state = dayState(date, today, finishedDates, plan);
        const selected = changing && selectedDay === day;
        return (
          <Pressable
            key={date.toISOString()}
            accessibilityRole={changing ? 'button' : undefined}
            accessibilityState={{ selected }}
            disabled={!changing}
            onPress={() => setSelectedDay(day)}
            style={[styles.planRow, selected && styles.planRowSelected]}
          >
            <Text style={styles.planDay}>{DAY_NAMES[day]}</Text>
            <Text style={styles.planRoutine}>{routine || 'Rest'}</Text>
            <Text style={styles.planState}>{state}</Text>
          </Pressable>
        );
      })}

      {changing && selectedDay != null ? (
        <View style={styles.routines}>
          {ROUTINES.map((routine) => {
            const current = (plan[selectedDay] || 'Rest') === routine;
            return (
              <Pressable
                key={routine}
                accessibilityRole="button"
                accessibilityState={{ selected: current }}
                onPress={() => chooseRoutine(routine)}
                style={({ pressed }) => [
                  styles.routineButton,
                  current && styles.routineButtonCurrent,
                  pressed && ui.pressed,
                ]}
              >
                <Text style={[styles.routineText, current && styles.routineTextCurrent]}>{routine}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={resetPlan}
          style={({ pressed }) => [styles.actionButton, pressed && ui.pressed]}
        >
          <Text style={styles.actionText}>Reset Plan</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={toggleChange}
          style={({ pressed }) => [styles.actionButton, styles.changeButton, pressed && ui.pressed]}
        >
          <Text style={[styles.actionText, styles.changeText]}>{changing ? 'Cancel' : 'Change Plan'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hint: {
    color: '#FFEE00',
    fontSize: 15,
    marginBottom: 8,
  },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2c2c2e',
  },
  planRowSelected: {
    backgroundColor: '#1c1c1e',
    borderRadius: 10,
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
    fontSize: 12,
  },
  routines: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  routineButton: {
    borderWidth: 1,
    borderColor: '#3a3a3c',
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 44,
    justifyContent: 'center',
  },
  routineButtonCurrent: {
    borderColor: '#FFEE00',
  },
  routineText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  routineTextCurrent: {
    color: '#FFEE00',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  actionButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a3c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeButton: {
    backgroundColor: '#FFEE00',
    borderColor: '#FFEE00',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  changeText: {
    color: '#000000',
  },
});
