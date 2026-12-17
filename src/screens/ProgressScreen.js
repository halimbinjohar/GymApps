import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { addDays, monthCells, sameDay, startOfWeek, weekSpan, WEEKDAY_LABELS } from '../plan';
import { ui } from '../theme';

export default function ProgressScreen({ today, finishedDates }) {
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const cells = monthCells(cursor);
  const currentMonth = cursor.getFullYear() === today.getFullYear() && cursor.getMonth() === today.getMonth();
  const weeks = Array.from({ length: 8 }, (_, index) => addDays(startOfWeek(today), (index - 7) * 7));
  const title = cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  return (
    <View>
      <Text style={ui.screenTitle}>Progress</Text>
      <Text style={ui.screenLead}>Finished sessions only. Opening this screen changes nothing.</Text>

      <View style={styles.monthHeader}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Earlier month"
          onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
          style={styles.monthArrow}
        >
          <Text style={styles.monthArrowText}>‹</Text>
        </Pressable>
        <Text style={styles.monthTitle}>{title}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Later month"
          disabled={currentMonth}
          onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
          style={styles.monthArrow}
        >
          <Text style={[styles.monthArrowText, currentMonth && styles.monthArrowDisabled]}>›</Text>
        </Pressable>
      </View>

      <View style={styles.monthGrid}>
        {WEEKDAY_LABELS.map((label) => (
          <Text key={label} style={styles.monthDow}>
            {label}
          </Text>
        ))}
        {cells.map((date, index) => {
          if (!date) return <View key={`empty-${index}`} style={styles.monthCell} />;
          const filled = finishedDates.some((done) => sameDay(done, date));
          const isToday = sameDay(date, today);
          return (
            <View key={date.toISOString()} style={styles.monthCell}>
              <View style={[styles.monthDayFace, filled && styles.monthFilled, isToday && styles.monthToday]}>
                <Text style={[styles.monthDay, filled && styles.monthDayFilled]}>{date.getDate()}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <Text style={styles.sectionLabel}>Volume by week</Text>
      {weeks.map((monday, index) => (
        <View key={monday.toISOString()} style={styles.volumeRow}>
          <Text style={[styles.volumeWeek, index === weeks.length - 1 && styles.volumeWeekCurrent]}>
            {weekSpan(monday)}
          </Text>
          <Text style={styles.volumeValue}>—</Text>
        </View>
      ))}

      <Text style={styles.sectionLabel}>Records</Text>
      <View style={ui.card}>
        <Text style={ui.bodyCopy}>
          Each exercise keeps one best set. A new record is written when the session is finished.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 12,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  monthTitle: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
  },
  monthArrow: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthArrowText: {
    color: '#FFEE00',
    fontSize: 28,
    lineHeight: 30,
  },
  monthArrowDisabled: {
    color: '#3a3a3c',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  monthDow: {
    width: '14.2857%',
    textAlign: 'center',
    color: '#8e8e93',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
  },
  monthCell: {
    width: '14.2857%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  monthDayFace: {
    flex: 1,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  monthFilled: {
    backgroundColor: '#FFEE00',
  },
  monthToday: {
    borderWidth: 2,
    borderColor: '#ff9f0a',
    borderRadius: 8,
  },
  monthDay: {
    color: '#d1d1d6',
    fontSize: 13,
  },
  monthDayFilled: {
    color: '#000000',
    fontWeight: '700',
  },
  volumeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2c2c2e',
  },
  volumeWeek: {
    color: '#d1d1d6',
    fontSize: 15,
  },
  volumeWeekCurrent: {
    color: '#ffffff',
    fontWeight: '600',
  },
  volumeValue: {
    color: '#8e8e93',
    fontSize: 15,
  },
});
