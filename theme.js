import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F4FCFA', green: '#438F69', pastelGreen: '#A8D5BA',
  pink: '#FCE4E6', sage: '#E6F0E8', purple: '#EBD8EF',
  text: '#1F2925', secondary: '#8A9690', white: '#FFFFFF',
  border: '#DCEBE2', taskBorder: '#BCD9C7', active: '#DDEFE4',
  darkGreen: '#356D50', pinkText: '#B85D67', purpleText: '#8B569B',
};

export const sharedStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 32 },
  brand: { color: colors.darkGreen, fontSize: 34, fontWeight: '800', letterSpacing: -1.5, marginBottom: 36 },
  heading: { color: colors.text, fontSize: 28, fontWeight: '700', letterSpacing: -0.7 },
  subtitle: { color: colors.secondary, fontSize: 15, lineHeight: 23, marginTop: 8 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '600' },
});
