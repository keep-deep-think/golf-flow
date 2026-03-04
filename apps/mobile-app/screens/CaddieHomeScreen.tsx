/**
 * 球童端工作台
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { Avatar, Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Shadow, Spacing } from '../constants/theme';
import { mockCaddieTasks, mockCaddieUser, mockCurrentService, mockPendingServices, mockTodayTags } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function CaddieHomeScreen({ onNavigate }: Props) {
  return (
    <ScrollView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.topNav}>
        <Text style={styles.logo}>
          Golf<Text style={styles.logoAccent}>Flow</Text>
          <Text style={styles.logoSuffix}> 球童版</Text>
        </Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>在岗</Text>
        </View>
      </View>

      {/* 今日任务 */}
      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.taskCard}>
        <View style={styles.taskHeader}>
          <Text style={styles.taskTitle}>今日任务</Text>
          <Text style={styles.taskDate}>2026年1月19日</Text>
        </View>
        <View style={styles.taskStats}>
          <View style={styles.taskStatItem}>
            <Text style={styles.taskStatValue}>{mockCaddieTasks.completed}</Text>
            <Text style={styles.taskStatLabel}>已完成</Text>
          </View>
          <View style={styles.taskStatItem}>
            <Text style={[styles.taskStatValue, { color: Colors.accent }]}>{mockCaddieTasks.inProgress}</Text>
            <Text style={styles.taskStatLabel}>进行中</Text>
          </View>
          <View style={styles.taskStatItem}>
            <Text style={styles.taskStatValue}>{mockCaddieTasks.pending}</Text>
            <Text style={styles.taskStatLabel}>待服务</Text>
          </View>
        </View>
      </LinearGradient>

      {/* 当前服务 */}
      <Card highlighted>
        <View style={styles.cardHeader}>
          <View style={styles.inProgressBadge}>
            <Text style={styles.badgeText}>进行中</Text>
          </View>
          <Text style={styles.holeInfo}>第 {mockCurrentService.currentHole} 洞</Text>
        </View>
        <View style={styles.serviceRow}>
          <Avatar name={mockCurrentService.player.name} color={mockCurrentService.player.avatarColor} size="lg" />
          <View style={styles.serviceInfo}>
            <Text style={styles.playerName}>{mockCurrentService.player.name}</Text>
            <Text style={styles.serviceDetail}>
              {mockCurrentService.tournament.name} · {mockCurrentService.group}
            </Text>
          </View>
        </View>
        <View style={styles.serviceActions}>
          <Button title="录入成绩" variant="accent" onPress={() => onNavigate('caddie-scoring')} style={{ flex: 1 }} />
          <Button title="呼叫服务" variant="primary" />
        </View>
      </Card>

      {/* 待服务列表 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>待服务</Text>
        </View>
        {mockPendingServices.map((service) => (
          <View key={service.id} style={styles.pendingItem}>
            <Avatar name={service.player.name} color={service.player.avatarColor} size="md" />
            <View style={styles.pendingInfo}>
              <Text style={styles.pendingName}>{service.player.name}</Text>
              <Text style={styles.pendingDetail}>
                {service.teeTime} 开球 · {service.group}
              </Text>
            </View>
            <View style={[styles.timeBadge, service.urgent && styles.timeBadgeUrgent]}>
              <Text style={[styles.timeText, service.urgent && styles.timeTextUrgent]}>{service.timeLeft}</Text>
            </View>
          </View>
        ))}
      </Card>

      {/* 今日评价 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>今日评价</Text>
          <Text style={styles.ratingBadge}>⭐ {mockCaddieUser.rating}</Text>
        </View>
        <View style={styles.tagsRow}>
          {mockTodayTags.map((item) => (
            <View key={item.tag} style={styles.tagItem}>
              <Text style={styles.tagText}>
                {item.tag} ×{item.count}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* 功能入口: 排班、收入、个人中心 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>常用功能</Text>
        </View>
        <View style={styles.quickGrid}>
          <TouchableOpacity style={styles.quickItem} onPress={() => onNavigate('caddie-schedule')}>
            <Text style={styles.quickLabel}>📅 排班</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickItem} onPress={() => onNavigate('caddie-income')}>
            <Text style={styles.quickLabel}>💰 收入</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickItem} onPress={() => onNavigate('caddie-profile')}>
            <Text style={styles.quickLabel}>⚙️ 我的</Text>
          </TouchableOpacity>
        </View>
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
  logoSuffix: {
    fontWeight: '400',
    fontSize: 16,
  },
  statusBadge: {
    backgroundColor: Colors.success,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  statusText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  // 今日任务
  taskCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    margin: Spacing.md,
    ...Shadow.md,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  taskTitle: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  taskDate: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  taskStats: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  taskStatItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  taskStatValue: {
    fontSize: FontSize.xxxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  taskStatLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 卡片头部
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
  inProgressBadge: {
    backgroundColor: Colors.accent,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  badgeText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  holeInfo: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 当前服务
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  serviceInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  serviceDetail: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  serviceActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  // 待服务
  pendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  pendingInfo: {
    flex: 1,
  },
  pendingName: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  pendingDetail: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  timeBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  timeBadgeUrgent: {
    backgroundColor: Colors.warning,
  },
  timeText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  timeTextUrgent: {
    color: Colors.bgDark,
  },
  // 评价
  ratingBadge: {
    fontSize: FontSize.md,
    color: Colors.birdie,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  tagItem: {
    backgroundColor: 'rgba(34,197,94,0.2)',
    paddingVertical: 6,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  tagText: {
    fontSize: FontSize.sm,
    color: Colors.success,
  },
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: Spacing.sm,
  },
  quickItem: {
    padding: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.sm,
    minWidth: 80,
    alignItems: 'center',
  },
  quickLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },
});
