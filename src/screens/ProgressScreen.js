import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { monthCells, sameDay, WEEKDAY_LABELS } from '../plan';
import { bodyFatPercent, bodyMassIndex } from '../profile';
import { ui } from '../theme';

function formatMeasure(value, suffix = '') {
  return value == null ? '—' : `${value.toFixed(1)}${suffix}`;
}

export default function ProgressScreen({ today, finishedDates, profile }) {
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const cells = monthCells(cursor);
  const currentMonth = cursor.getFullYear() === today.getFullYear() && cursor.getMonth() === today.getMonth();
  const title = cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const bmi = bodyMassIndex(profile);
  const bodyFat = bodyFatPercent(profile);

  return (
    <View style={ui.view}>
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

      <Text style={styles.sectionLabel}>Body</Text>
      <View style={[ui.card, styles.bodyCard]}>
        <View style={styles.bodyRow}>
          <Text style={styles.bodyLabel}>BMI</Text>
          <Text style={styles.bodyValue}>{formatMeasure(bmi)}</Text>
        </View>
        <Text style={ui.bodyCopy}>
          {bmi == null
            ? 'Add body weight and height on Your profile to see BMI.'
            : 'BMI uses body weight and height.'}
        </Text>
        <View style={styles.bodyRow}>
          <Text style={styles.bodyLabel}>Body fat</Text>
          <Text style={styles.bodyValue}>{formatMeasure(bodyFat, '%')}</Text>
        </View>
        <Text style={ui.bodyCopy}>
          {bodyFat == null
            ? profile.gender === 'female'
              ? 'Add height, neck, waist, and hips on Profile to estimate body fat with the US Navy method.'
              : 'Add height, neck, abdomen, and Male or Female on Profile to estimate body fat with the US Navy method.'
            : profile.gender === 'female'
              ? 'US Navy estimate for women uses height, neck, waist, and hips from Profile.'
              : 'US Navy estimate for men uses height, neck, and abdomen from Profile.'}
        </Text>
      </View>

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
  bodyCard: {
    marginBottom: 20,
  },
  bodyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  bodyLabel: {

    fontWeight: '900',
    color: '#d1d1d6',
    fontSize: 16,
  },
  bodyValue: {
    color: '#FFEE00',
    fontSize: 22,
    fontWeight: '700',
  },
});
