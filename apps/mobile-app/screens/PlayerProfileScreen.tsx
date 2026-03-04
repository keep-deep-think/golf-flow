/**
 * 球员端个人中心页面
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Avatar, Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockHandicapTrend, mockPlayerUser } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export default function PlayerProfileScreen({ onNavigate, onLogout }: Props) {
  // 图表高度计算
  const maxHandicap = Math.max(...mockHandicapTrend.map((d) => d.value));
  const minHandicap = Math.min(...mockHandicapTrend.map((d) => d.value));
  const range = maxHandicap - minHandicap || 1;

  return (
    <ScrollView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.topNav}>
        <Text style={styles.logo}>
          Golf<Text style={styles.logoAccent}>Flow</Text>
        </Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* 用户信息卡片 */}
      <Card style={styles.userCard}>
        <Avatar name={mockPlayerUser.name} size="xl" color={Colors.accent} />
        <Text style={styles.userName}>{mockPlayerUser.name}</Text>
        <Text style={styles.userInfo}>
          {mockPlayerUser.memberLevel} · {mockPlayerUser.club}
        </Text>
        <View style={styles.userStats}>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>{mockPlayerUser.handicap}</Text>
            <Text style={styles.userStatLabel}>差点</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>{mockPlayerUser.totalRounds}</Text>
            <Text style={styles.userStatLabel}>场次</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>{mockPlayerUser.bestScore}</Text>
            <Text style={styles.userStatLabel}>最佳</Text>
          </View>
        </View>
      </Card>

      {/* 会员权益 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>会员权益</Text>
          <TouchableOpacity>
            <Text style={styles.viewDetail}>查看详情</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>升级至铂金会员</Text>
            <Text style={styles.progressValue}>8/10 场</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '80%' }]} />
          </View>
          <Text style={styles.progressHint}>再打 2 场即可解锁练习场月卡</Text>
        </View>
        <View style={styles.benefitRow}>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🎁</Text>
            <Text style={styles.benefitLabel}>待领取 {mockPlayerUser.gifts}</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🎫</Text>
            <Text style={styles.benefitLabel}>优惠券 {mockPlayerUser.coupons}</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>⭐</Text>
            <Text style={styles.benefitLabel}>积分 {mockPlayerUser.points.toLocaleString()}</Text>
          </View>
        </View>
      </Card>

      {/* 差点走势 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>差点走势</Text>
          <Text style={styles.trendBadge}>↓ 1.2 近30天</Text>
        </View>
        <View style={styles.chartContainer}>
          {mockHandicapTrend.map((d, i) => {
            const height = ((maxHandicap - d.value) / range) * 80 + 20;
            const isLast = i === mockHandicapTrend.length - 1;
            return (
              <View key={d.month} style={styles.chartBar}>
                <View style={[styles.bar, { height: `${height}%` }, isLast && { backgroundColor: Colors.accent }]} />
              </View>
            );
          })}
        </View>
        <View style={styles.chartLabels}>
          {mockHandicapTrend.map((d) => (
            <Text key={d.month} style={styles.chartLabel}>
              {d.month}
            </Text>
          ))}
        </View>
      </Card>

      {/* 功能菜单 */}
      <Card style={styles.menuCard}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>我的战报</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>我的球队</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>消费记录</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, styles.menuItemLast]}>
          <Text style={styles.menuText}>设置</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* 退出登录 */}
      <View style={styles.logoutArea}>
        <Button title="退出登录" variant="danger" fullWidth onPress={onLogout} />
      </View>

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
  // 用户卡片
  userCard: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
  userName: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
  },
  userInfo: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: Spacing.md,
  },
  userStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  userStatItem: {
    alignItems: 'center',
  },
  userStatValue: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  userStatLabel: {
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
  viewDetail: {
    fontSize: FontSize.sm,
    color: Colors.accent,
  },
  // 进度
  progressSection: {
    marginBottom: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  progressValue: {
    fontSize: FontSize.md,
    color: Colors.accent,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
  },
  progressHint: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  // 权益
  benefitRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  benefitItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  benefitLabel: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
  // 差点走势
  trendBadge: {
    fontSize: FontSize.sm,
    color: Colors.success,
  },
  chartContainer: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    paddingTop: 20,
  },
  chartBar: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  chartLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    flex: 1,
    textAlign: 'center',
  },
  // 菜单
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuText: {
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
  },
  menuArrow: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  // 退出
  logoutArea: {
    paddingHorizontal: Spacing.md,
  },
});
