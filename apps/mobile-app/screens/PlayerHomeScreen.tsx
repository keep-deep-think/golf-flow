/**
 * 球员端首页
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../constants/theme';
import { mockCurrentTournament, mockPlayerUser, mockUpcomingTournaments } from '../data/mockData';

export default function PlayerHomeScreen() {
  const handleNavigate = (route: string) => {
    console.log(`Navigate to ${route}`);
    // Future: Implement Navigation
  };

  return (
    <ScrollView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.topNav}>
        <Text style={styles.logo}>
          Golf<Text style={styles.logoAccent}>Flow</Text>
        </Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* 欢迎区域 */}
      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.welcomeCard}>
        <Text style={styles.greeting}>早上好，{mockPlayerUser.name}</Text>
        <Text style={styles.subtitle}>今日天气晴朗，适合打球 ⛳</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockPlayerUser.handicap}</Text>
            <Text style={styles.statLabel}>当前差点</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockPlayerUser.bestScore}</Text>
            <Text style={styles.statLabel}>最佳成绩</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockPlayerUser.totalRounds}</Text>
            <Text style={styles.statLabel}>总场次</Text>
          </View>
        </View>
      </LinearGradient>

      {/* 进行中的赛事 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>进行中的赛事</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>查看全部</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.eventCard}>
          <View style={styles.eventInfo}>
            <Text style={styles.eventName}>{mockCurrentTournament.name}</Text>
            <Text style={styles.eventVenue}>{mockCurrentTournament.venue} · 进行中</Text>
          </View>
          <View style={styles.holeBadge}>
            <Text style={styles.holeBadgeText}>第{mockCurrentTournament.currentHole}洞</Text>
          </View>
        </View>
        <View style={styles.eventActions}>
          <Button title="继续记分" variant="accent" onPress={() => handleNavigate('scoring')} style={{ flex: 1 }} />
          <Button title="排行榜" variant="primary" onPress={() => handleNavigate('leaderboard')} />
        </View>
      </Card>

      {/* 快捷功能 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>快捷功能</Text>
        </View>
        <View style={styles.quickGrid}>
          <TouchableOpacity style={styles.quickItem} onPress={() => handleNavigate('scoring')}>
            <View style={[styles.quickIcon, { backgroundColor: Colors.primary }]}>
              <Ionicons name="create" size={24} color={Colors.textPrimary} />
            </View>
            <Text style={styles.quickLabel}>记分</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickItem} onPress={() => handleNavigate('leaderboard')}>
            <View style={[styles.quickIcon, { backgroundColor: Colors.accent }]}>
              <Ionicons name="stats-chart" size={24} color={Colors.textPrimary} />
            </View>
            <Text style={styles.quickLabel}>排行榜</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickItem}>
            <View style={[styles.quickIcon, { backgroundColor: Colors.primary }]}>
              <Ionicons name="calendar" size={24} color={Colors.textPrimary} />
            </View>
            <Text style={styles.quickLabel}>预订</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickItem}>
            <View style={[styles.quickIcon, { backgroundColor: Colors.primary }]}>
              <Ionicons name="people" size={24} color={Colors.textPrimary} />
            </View>
            <Text style={styles.quickLabel}>球童</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* 即将举行 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>即将举行</Text>
        </View>
        {mockUpcomingTournaments.map((tournament) => (
          <View key={tournament.id} style={styles.upcomingItem}>
            <View style={styles.dateBadge}>
              <Text style={styles.dateDay}>{tournament.day}</Text>
              <Text style={styles.dateMonth}>{tournament.month}</Text>
            </View>
            <View style={styles.upcomingInfo}>
              <Text style={styles.upcomingName}>{tournament.name}</Text>
              <Text style={styles.upcomingVenue}>
                {tournament.venue} · {tournament.participants}人
              </Text>
            </View>
            <Button title="报名" variant="primary" size="sm" />
          </View>
        ))}
      </Card>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  // 顶部导航
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    paddingTop: 60,
    backgroundColor: Colors.primary,
  },
  logo: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  logoAccent: {
    color: Colors.accent,
  },
  // 欢迎卡片
  welcomeCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    margin: Spacing.md,
    marginTop: 0,
    ...Shadow.md,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  // 卡片通用
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  viewAll: {
    fontSize: FontSize.md,
    color: Colors.accent,
  },
  // 赛事卡片
  eventCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  eventInfo: {},
  eventName: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  eventVenue: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  holeBadge: {
    backgroundColor: Colors.success,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  holeBadgeText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  eventActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  // 快捷功能
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickItem: {
    alignItems: 'center',
  },
  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  quickLabel: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  // 即将举行
  upcomingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  dateBadge: {
    width: 48,
    height: 48,
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dateMonth: {
    fontSize: FontSize.xs,
    color: Colors.textPrimary,
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingName: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  upcomingVenue: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
