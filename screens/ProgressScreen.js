import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useContext } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TaskContext } from '../context/TaskContext';
import { colors, sharedStyles } from '../theme';

export default function ProgressScreen() {
  const { tasks } = useContext(TaskContext);
  // Derive statistics from context so there is no second state to keep in sync.
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={sharedStyles.screen}>
      <ScrollView contentContainerStyle={sharedStyles.content}>
        <Text style={sharedStyles.brand}>turumanon.</Text>
        <Text style={sharedStyles.heading} accessibilityRole="header">Your Progress</Text>
        <Text style={sharedStyles.subtitle}>Every small step counts.</Text>
        <View style={styles.dashboard}>
          <View style={styles.row}>
            <View style={[styles.card, styles.totalCard]}>
              <Text style={styles.cardLabel}>Total Tasks</Text>
              <View style={styles.totalBottom}>
                <View style={styles.targetIcon} accessible={false}>
                  <MaterialCommunityIcons name="bullseye-arrow" size={54} color={colors.green} />
                </View>
                <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.number, styles.totalNumber]}>{total}</Text>
              </View>
            </View>
            <View style={[styles.card, styles.pendingCard]}>
              <Text style={styles.cardLabel}>Pending Tasks</Text>
              <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.number, styles.pendingNumber]}>{pending}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={[styles.card, styles.completedCard]}>
              <Text style={styles.cardLabel}>Completed Tasks</Text>
              <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.number, styles.completedNumber]}>{completed}</Text>
            </View>
            <View style={[styles.card, styles.rateCard]}>
              <Text style={styles.cardLabel}>Completion Rate</Text>
              <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.number, styles.rateNumber]}>{percentage}%</Text>
              <View style={styles.miniTrack}><View style={[styles.miniFill, { width: `${percentage}%` }]} /></View>
            </View>
          </View>
        </View>
        <View style={styles.overallHeader}>
          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Overall Progress</Text>
          <Text style={styles.percent}>{percentage}%</Text>
        </View>
        <View
          style={styles.progressTrack}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Overall task completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
        >
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.caption} accessibilityLiveRegion="polite">{completed} of {total} tasks completed</Text>
        <Text style={styles.encouragement}>
          {total === 0 ? 'Your progress starts with one small task.' : pending === 0 ? 'All done. Take a moment for yourself.' : 'One task at a time. You\'re getting there.'}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  dashboard: { marginTop: 28, gap: 14 },
  row: { flexDirection: 'row', gap: 14 },
  card: { minHeight: 178, borderRadius: 24, padding: 18, justifyContent: 'space-between', minWidth: 0 },
  cardLabel: { color: colors.text, fontSize: 14, lineHeight: 20, fontWeight: '500' },
  number: { fontSize: 60, fontWeight: '800', letterSpacing: -2, fontVariant: ['tabular-nums'], marginTop: 12 },
  totalCard: { flex: 1.5, backgroundColor: colors.pastelGreen },
  totalBottom: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  targetIcon: { opacity: 0.25, position: 'absolute', bottom: 8, left: -2 },
  totalNumber: { color: colors.darkGreen, textAlign: 'right', flex: 1, paddingLeft: 30 },
  pendingCard: { flex: 1, backgroundColor: colors.pink },
  pendingNumber: { color: colors.pinkText, textAlign: 'center' },
  completedCard: { flex: 1, backgroundColor: colors.sage },
  completedNumber: { color: colors.green, textAlign: 'center' },
  rateCard: { flex: 1.5, backgroundColor: colors.purple },
  rateNumber: { color: colors.purpleText, fontSize: 48, textAlign: 'center' },
  miniTrack: { height: 6, backgroundColor: '#D3B8DC', borderRadius: 3, overflow: 'hidden', marginTop: 12, marginBottom: 4 },
  miniFill: { height: '100%', backgroundColor: colors.purpleText, borderRadius: 3 },
  overallHeader: { marginTop: 34, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  percent: { fontSize: 15, fontWeight: '700', color: colors.green },
  progressTrack: { height: 12, borderRadius: 6, backgroundColor: '#DFEDE4', overflow: 'hidden', marginTop: 18 },
  progressFill: { height: '100%', borderRadius: 6, backgroundColor: colors.green },
  caption: { color: colors.secondary, fontSize: 14, marginTop: 12 },
  encouragement: { color: colors.darkGreen, fontSize: 14, lineHeight: 22, marginTop: 28 },
});
