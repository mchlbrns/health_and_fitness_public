import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '../context/UserContext';

export default function ProgressScreen() {
  const { user } = useUser();

  const nextLevelXp = user.level * 100;
  const progress = (user.xp / nextLevelXp) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Agent Stats</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Current Level</Text>
          <Text style={styles.statValue}>{user.level}</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.xpText}>{user.xp} / {nextLevelXp} XP</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.miniCard}>
            <Text style={styles.miniLabel}>Streak</Text>
            <Text style={styles.miniValue}>{user.streak} Days</Text>
          </View>
          <View style={styles.miniCard}>
            <Text style={styles.miniLabel}>Missions</Text>
            <Text style={styles.miniValue}>{user.missionsCompleted}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Badges</Text>
        <View style={styles.badgeGrid}>
          <View style={styles.badge}>
            <View style={styles.badgeIcon}><Text>☕️</Text></View>
            <Text style={styles.badgeText}>Coffee Master</Text>
          </View>
          <View style={styles.badge}>
            <View style={[styles.badgeIcon, styles.locked]}><Text>🔒</Text></View>
            <Text style={styles.badgeText}>Ninja Vanish</Text>
          </View>
          <View style={styles.badge}>
             <View style={[styles.badgeIcon, styles.locked]}><Text>🔒</Text></View>
            <Text style={styles.badgeText}>Stairway to Heaven</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 16,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#333',
    marginVertical: 8,
  },
  progressBarBg: {
    width: '100%',
    height: 12,
    backgroundColor: '#eee',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6200ee',
  },
  xpText: {
    marginTop: 8,
    color: '#666',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  miniCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
  },
  miniLabel: {
    color: '#888',
    fontSize: 12,
  },
  miniValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badge: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  badgeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  locked: {
    opacity: 0.5,
  },
  badgeText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#555',
  },
});
