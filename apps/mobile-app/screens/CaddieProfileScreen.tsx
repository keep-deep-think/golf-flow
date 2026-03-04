/**
 * 球童端个人中心页面
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Avatar, Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockAnnouncement, mockCaddieUser } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export default function CaddieProfileScreen({ onNavigate, onLogout }: Props) {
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

      {/* 个人信息 */}
      <Card style={styles.profileCard}>
        <Avatar name={mockCaddieUser.name} size="xl" color={Colors.primary} />
        <Text style={styles.userName}>{mockCaddieUser.name}</Text>
        <Text style={styles.userInfo}>
          工号: {mockCaddieUser.employeeId} · {mockCaddieUser.experience}年经验
        </Text>
        <View style={styles.userStats}>
          <View style={styles.userStatItem}>
            <Text style={[styles.userStatValue, { color: Colors.birdie }]}>{mockCaddieUser.rating}</Text>
            <Text style={styles.userStatLabel}>评分</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={styles.userStatValue}>{mockCaddieUser.totalService}</Text>
            <Text style={styles.userStatLabel}>总服务</Text>
          </View>
          <View style={styles.userStatItem}>
            <Text style={[styles.userStatValue, { color: Colors.success }]}>{mockCaddieUser.positiveRate}%</Text>
            <Text style={styles.userStatLabel}>好评率</Text>
          </View>
        </View>
      </Card>

      {/* 功能菜单 */}
      <Card style={styles.menuCard}>
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Text style={styles.menuIcon}>📊</Text>
            <Text style={styles.menuText}>我的评价</Text>
          </View>
          <Text style={styles.menuArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Text style={styles.menuIcon}>🏢</Text>
            <Text style={styles.menuText}>申请挂靠球场</Text>
          </View>
          <Text style={styles.menuArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Text style={styles.menuIcon}>📅</Text>
            <Text style={styles.menuText}>历史服务</Text>
          </View>
          <Text style={styles.menuArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <Text style={styles.menuIcon}>💳</Text>
            <Text style={styles.menuText}>提现管理</Text>
          </View>
          <Text style={styles.menuArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, styles.menuItemLast]} onPress={() => onNavigate('caddie-home')}>
          <View style={styles.menuLeft}>
            <Ionicons name="home-outline" size={20} color={Colors.textSecondary} style={{ marginRight: 8 }} />
            <Text style={styles.menuText}>返回工作台</Text>
          </View>
        </TouchableOpacity>
      </Card>

      {/* 公告 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>📢 公告</Text>
        </View>
        <View style={styles.announcement}>
          <Text style={styles.announcementTitle}>{mockAnnouncement.title}</Text>
          <Text style={styles.announcementContent}>{mockAnnouncement.content}</Text>
        </View>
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
  // 个人信息
  profileCard: {
    alignItems: 'center',
  },
  userName: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.md,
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
    backgroundColor: Colors.bgCard,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuText: {
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
  },
  menuArrow: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
  },
  // 卡片头部
  cardHeader: {
    marginBottom: Spacing.md,
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  // 公告
  announcement: {
    padding: Spacing.sm,
    backgroundColor: 'rgba(249, 115, 22, 0.1)',
    borderRadius: BorderRadius.sm,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  announcementTitle: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  announcementContent: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 退出
  logoutArea: {
    paddingHorizontal: Spacing.md,
  },
});
