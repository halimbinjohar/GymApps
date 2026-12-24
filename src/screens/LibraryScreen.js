import { useEffect, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';

import PushUpAnimation from '../animations/PushUpAnimation';
import { ui } from '../theme';

const EXERCISES = [
  {
    id: 'lat-pulldown',
    name: 'Lat pulldown',
    description: 'A demo that loops, and three cues for this lift.',
    Animation: null,
    cues: [],
  },
  {
    id: 'push-up',
    name: 'Push-up',
    Animation: PushUpAnimation,
    cues: [
      'Keep your body straight from head to heels.',
      'Lower your chest toward the floor.',
      'Push back up until your arms are straight.',
    ],
  },
];

export default function LibraryScreen({ gender }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = EXERCISES.find((exercise) => exercise.id === selectedId);

  useEffect(() => {
    if (!selectedId) return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setSelectedId(null);
      return true;
    });
    return () => subscription.remove();
  }, [selectedId]);

  if (selected) {
    const Animation = selected.Animation;
    return (
      <View style={ui.view}>
        <Pressable
          accessibilityRole="button"
          onPress={() => setSelectedId(null)}
          style={ui.backButton}
        >
          <Text style={ui.backText}>‹ Library</Text>
        </Pressable>
        <View style={ui.card}>
          <Text style={ui.cardKicker}>Exercise</Text>
          <Text style={ui.cardTitle}>{selected.name}</Text>
          {Animation ? <Animation gender={gender} /> : null}
          {selected.description ? <Text style={ui.bodyCopy}>{selected.description}</Text> : null}
          {selected.cues.map((cue, index) => (
            <Text key={cue} style={styles.cue}>
              {index + 1}. {cue}
            </Text>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={ui.view}>
      <Text style={ui.screenTitle}>Library</Text>
      <Text style={ui.screenLead}>
        Look up a lift without starting one. Start still opens today's routine.
      </Text>
      {EXERCISES.map((exercise) => (
        <Pressable
          key={exercise.id}
          accessibilityRole="button"
          accessibilityLabel={`Open ${exercise.name}`}
          onPress={() => setSelectedId(exercise.id)}
          style={({ pressed }) => [ui.card, styles.listCard, pressed && ui.pressed]}
        >
          <View style={styles.listText}>
            <Text style={ui.cardKicker}>Exercise</Text>
            <Text style={ui.cardTitle}>{exercise.name}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listText: {
    flex: 1,
  },
  chevron: {
    color: '#FFEE00',
    fontSize: 28,
    lineHeight: 28,
    marginLeft: 12,
  },
  cue: {
    color: '#d1d1d6',
    fontSize: 15,
    lineHeight: 21,
    marginTop: 8,
  },
});
