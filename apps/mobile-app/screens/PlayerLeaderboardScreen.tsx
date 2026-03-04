/**
 * 球员端排行榜页面
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockCurrentTournament, mockLeaderboard } from '../data/mockData';

type LeaderboardType = 'gross' | 'net';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function PlayerLeaderboardScreen({ onNavigate }: Props) {
  const [type, setType] = useState<LeaderboardType>('gross');

  // 前三名
  const top3 = mockLeaderboard.slice(0, 3);
  // 第4名起
  const rest = mockLeaderboard.slice(3);

  return (
    <ScrollView style={styles.container}>
      {/* 赛事信息 */}
      <LinearGradient colors={[Colors.primary, 'transparent']} style={styles.header}>
        <Text style={styles.venue}>{mockCurrentTournament.venue}</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockCurrentTournament.participants}</Text>
            <Text style={styles.statLabel}>参赛</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {mockCurrentTournament.currentHole}/{mockCurrentTournament.totalHoles}
            </Text>
            <Text style={styles.statLabel}>进度</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockCurrentTournament.elapsedTime}</Text>
            <Text style={styles.statLabel}>用时</Text>
          </View>
        </View>
      </LinearGradient>

      {/* 榜单切换 */}
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, type === 'gross' && styles.tabActive]} onPress={() => setType('gross')}>
          <Text style={[styles.tabText, type === 'gross' && styles.tabTextActive]}>总杆榜</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, type === 'net' && styles.tabActive]} onPress={() => setType('net')}>
          <Text style={[styles.tabText, type === 'net' && styles.tabTextActive]}>净杆榜</Text>
        </TouchableOpacity>
      </View>

      {/* 前三名 */}
      <View style={styles.top3Row}>
        {/* 第二名 */}
        <View style={styles.top3Item}>
          <View style={[styles.top3Avatar, { backgroundColor: Colors.silver }]}>
            <Text style={styles.top3AvatarText}>{top3[1].name.charAt(0)}</Text>
          </View>
          <Text style={styles.top3Name}>
            {top3[1].name} {top3[1].diff >= 0 ? '+' : ''}
            {top3[1].diff === 0 ? 'E' : top3[1].diff}
          </Text>
        </View>
        {/* 第一名 */}
        <View style={[styles.top3Item, styles.top3First]}>
          <Text style={styles.crown}>👑</Text>
          <View style={[styles.top3Avatar, styles.top3AvatarFirst, { backgroundColor: Colors.birdie }]}>
            <Text style={[styles.top3AvatarText, { color: Colors.bgDark, fontSize: 24 }]}>{top3[0].name.charAt(0)}</Text>
          </View>
          <Text style={styles.top3NameFirst}>
            {top3[0].name} {top3[0].diff >= 0 ? '+' : ''}
            {top3[0].diff === 0 ? 'E' : top3[0].diff}
          </Text>
        </View>
        {/* 第三名 */}
        <View style={styles.top3Item}>
          <View style={[styles.top3Avatar, { backgroundColor: Colors.bronze }]}>
            <Text style={styles.top3AvatarText}>{top3[2].name.charAt(0)}</Text>
          </View>
          <Text style={styles.top3Name}>
            {top3[2].name} {top3[2].diff >= 0 ? '+' : ''}
            {top3[2].diff === 0 ? 'E' : top3[2].diff}
          </Text>
        </View>
      </View>

      {/* 排行列表 */}
      <View style={styles.listContainer}>
        {rest.map((player) => (
          <View key={player.rank} style={[styles.listItem, player.isHighlight && styles.listItemHighlight]}>
            <View style={[styles.rank, player.isHighlight && { backgroundColor: Colors.accent }]}>
              <Text style={styles.rankText}>{player.rank}</Text>
            </View>
            <View style={styles.playerInfo}>
              <Text style={styles.playerName}>
                {player.name} {player.badge || ''}
              </Text>
              <Text style={styles.playerHandicap}>差点 {player.handicap}</Text>
              {player.note && <Text style={styles.playerNote}>{player.note}</Text>}
            </View>
            <View style={styles.scoreInfo}>
              <Text style={styles.totalScore}>{player.totalScore}</Text>
              <Text style={[styles.diffScore, player.diff > 0 ? styles.over : styles.under]}>
                {player.diff >= 0 ? '+' : ''}
                {player.diff}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* 赞助商 */}
      <Card style={styles.sponsorCard}>
        <Text style={styles.sponsorLabel}>赛事赞助商</Text>
        <Text style={styles.sponsorName}>{mockCurrentTournament.sponsor}</Text>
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
  // 头部
  header: {
    alignItems: 'center',
    padding: Spacing.md,
    // backgroundColor: Colors.primary, // Handled by Gradient
  },
  venue: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  statItem: {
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
  },
  // Tab
  tabRow: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Colors.textPrimary,
  },
  // 前三名
  top3Row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  top3Item: {
    alignItems: 'center',
  },
  top3First: {
    marginBottom: Spacing.md,
  },
  crown: {
    fontSize: 24,
    marginBottom: 4,
  },
  top3Avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  top3AvatarFirst: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  top3AvatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  top3Name: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  top3NameFirst: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  // 列表
  listContainer: {
    paddingHorizontal: Spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  listItemHighlight: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.birdie,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  rank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  rankText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  playerHandicap: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  playerNote: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  scoreInfo: {
    alignItems: 'flex-end',
  },
  totalScore: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  diffScore: {
    fontSize: FontSize.sm,
  },
  over: {
    color: Colors.danger,
  },
  under: {
    color: Colors.success,
  },
  // 赞助商
  sponsorCard: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  sponsorLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  sponsorName: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.accent,
  },
});
