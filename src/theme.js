import { StyleSheet } from 'react-native';

export const ui = StyleSheet.create({
  view: {
    marginVertical: '10%',
  },
  card: {
    backgroundColor: '#1c1c1e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardKicker: {
    color: '#8e8e93',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  metaLabel: {
    color: '#8e8e93',
    fontSize: 16,
  },
  metaValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.72,
  },
  screenTitle: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 8,
  },
  screenLead: {
    color: '#8e8e93',
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 20,
  },
  bodyCopy: {
    color: '#d1d1d6',
    fontSize: 15,
    lineHeight: 21,
    marginTop: 8,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
    marginBottom: 8,
  },
  backText: {
    color: '#FFEE00',
    fontSize: 17,
    fontWeight: '600',
  },
});
