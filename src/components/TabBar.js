import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

const TABS = ['Today', 'Library', 'Progress', 'Profile'];
const NAV_CLEARANCE = Platform.OS === 'android' ? 56 : 28;

export default function TabBar({ tab, onChange }) {
  return (
    <View style={[styles.tabBar, { paddingBottom: NAV_CLEARANCE }]}>
      {TABS.map((item) => {
        const selected = item === tab;
        return (
          <Pressable
            key={item}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(item)}
            style={styles.tab}
          >
            <Text style={[styles.tabLabel, selected && styles.tabLabelOn]}>{item}</Text>
            {selected ? <View style={styles.tabMark} /> : <View style={styles.tabMarkSpacer} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#2c2c2e',
    backgroundColor: '#000000',
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center',
  },
  tabLabel: {
    color: '#8e8e93',
    fontSize: 12,
    fontWeight: '600',
  },
  tabLabelOn: {
    color: '#FFEE00',
  },
  tabMark: {
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#FFEE00',
    marginTop: 6,
  },
  tabMarkSpacer: {
    height: 3,
    marginTop: 6,
  },
});
