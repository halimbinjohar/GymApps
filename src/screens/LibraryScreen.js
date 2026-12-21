import { Text, View } from 'react-native';

import { ui } from '../theme';

export default function LibraryScreen() {
  return (
    <View style={ui.view}>
      <Text style={ui.screenTitle}>Library</Text>
      <Text style={ui.screenLead}>
        Look up a lift without starting one. Start still opens today's routine.
      </Text>
      <View style={ui.card}>
        <Text style={ui.cardKicker}>Exercise</Text>
        <Text style={ui.cardTitle}>Lat pulldown</Text>
        <Text style={ui.bodyCopy}>A demo that loops, and three cues for this lift.</Text>
      </View>
    </View>
  );
}
  