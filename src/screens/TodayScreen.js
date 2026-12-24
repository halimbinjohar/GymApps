import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import DayMark from '../components/DayMark';
import { addDays, DAY_NAMES, DAY_SHORT, dayState, sameDay, startOfWeek } from '../plan';
import { ui } from '../theme';

export default function TodayScreen({
  name,
  today,
  finishedDates,
  sessionOpen,
  firstSession,
  photo,
  plan,
  onStart,
  onOpenWeek,
}) {
  const routine = plan[today.getDay()];
  const week = Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(today), index));
  const canTrain = Boolean(routine) && !finishedDates.some((done) => sameDay(done, today));
  const showLastTime = !firstSession && routine === 'Pull';
  const startLabel = sessionOpen ? 'Resume' : 'Start';

  return (
    <View style={ui.view}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.greetingName}>{name.trim() || 'Lifter'}</Text>
        </View>
        <Image
          source={photo ? { uri: photo } : require('../../assets/personprofile.jpg')}
          style={styles.avatar}
          accessibilityLabel="Profile image"
        />
      </View>

      {firstSession ? (
        <Text style={styles.firstLead}>
          This is your first session. Start opens today’s routine — no workout list.
        </Text>
      ) : null}

      <View style={styles.weekStrip}>
        {week.map((date) => {
          const state = dayState(date, today, finishedDates, plan);
          const dayRoutine = plan[date.getDay()];
          const caption = state === 'upcoming' ? dayRoutine : state;
          return (
            <View key={date.toISOString()} style={styles.weekDay}>
              <Text style={[styles.weekLabel, sameDay(date, today) && styles.weekLabelToday]}>
                {DAY_SHORT[date.getDay()]}
              </Text>
              <DayMark state={state} />
              <Text style={styles.weekCaption}>{caption}</Text>
            </View>
          );
        })}
      </View>

      <View style={ui.card}>
        <Text style={ui.cardKicker}>{DAY_NAMES[today.getDay()]}</Text>
        <Text style={ui.cardTitle}>{routine || 'Rest'}</Text>
        {showLastTime ? (
          <View style={ui.metaRow}>
            <Text style={ui.metaLabel}>Last time</Text>
            <Text style={ui.metaValue}>48 min</Text>
          </View>
        ) : null}
        {canTrain ? (
          <Pressable
            accessibilityRole="button"
            onPress={onStart}
            style={({ pressed }) => [styles.primaryButton, pressed && ui.pressed]}
          >
            <Text style={styles.primaryButtonText}>{startLabel}</Text>
          </Pressable>
        ) : null}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onOpenWeek}
        style={({ pressed }) => [styles.linkRow, pressed && ui.pressed]}
      >
        <View>
          <Text style={styles.linkTitle}>Week plan</Text>
          <Text style={styles.linkBody}>
            {firstSession ? 'See which routine belongs to each day' : 'Which routine belongs to each day'}
          </Text>
        </View>
        <Text style={styles.linkChevron}>›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  headerText: {
    flex: 1,
    marginRight: 16,
  },
  firstLead: {
    color: '#8e8e93',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  greeting: {
    color: '#FFEE00',
    fontSize: 40,
    lineHeight: 48,
    fontWeight: '700',
  },
  greetingName: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  weekStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  weekDay: {
    alignItems: 'center',
    flex: 1,
  },
  weekLabel: {
    color: '#8e8e93',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  weekLabelToday: {
    color: '#ffffff',
  },
  weekCaption: {
    color: '#8e8e93',
    fontSize: 10,
    marginTop: 6,
    textTransform: 'lowercase',
  },
  primaryButton: {
    marginTop: 20,
    backgroundColor: '#FFEE00',
    borderRadius: 12,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },
  linkRow: {
    backgroundColor: '#1c1c1e',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkBody: {
    color: '#8e8e93',
    fontSize: 13,
    marginTop: 2,
  },
  linkChevron: {
    color: '#FFEE00',
    fontSize: 28,
    lineHeight: 28,
  },
});
