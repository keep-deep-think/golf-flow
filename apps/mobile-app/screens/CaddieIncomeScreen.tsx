/**
 * 球童端收入页面
 */
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockIncome } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function CaddieIncomeScreen({ onNavigate }: Props) {
  const total = mockIncome.breakdown.service + mockIncome.breakdown.tips + mockIncome.breakdown.bonus;

  return (
    <ScrollView style={styles.container}>
      {/* 顶部返回导航 */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => onNavigate('caddie-home')}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>我的收入</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* 收入概览 */}
      <Card style={styles.incomeCard}>
        <View style={styles.incomeHeader}>
          <Text style={styles.incomeLabel}>本月收入</Text>
          <Text style={styles.incomeValue}>¥{mockIncome.monthly.toLocaleString()}</Text>
          <Text style={styles.incomeGrowth}>↑ {mockIncome.monthlyGrowth}% 较上月</Text>
        </View>
        <View style={styles.incomeRow}>
          <View style={styles.incomeItem}>
            <Text style={styles.incomeItemValue}>¥{mockIncome.today}</Text>
            <Text style={styles.incomeItemLabel}>今日</Text>
          </View>
          <View style={styles.incomeItem}>
            <Text style={styles.incomeItemValue}>¥{mockIncome.weekly.toLocaleString()}</Text>
            <Text style={styles.incomeItemLabel}>本周</Text>
          </View>
        </View>
      </Card>

      {/* 收入构成 */}
      <Card>
        <Text style={styles.cardTitle}>收入构成</Text>
        {/* 服务费 */}
        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <View style={styles.breakdownLabel}>
              <View style={[styles.dot, { backgroundColor: Colors.accent }]} />
              <Text style={styles.breakdownText}>服务费</Text>
            </View>
            <Text style={styles.breakdownValue}>¥{mockIncome.breakdown.service.toLocaleString()}</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(mockIncome.breakdown.service / total) * 100}%` }]} />
          </View>
        </View>
        {/* 小费 */}
        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <View style={styles.breakdownLabel}>
              <View style={[styles.dot, { backgroundColor: Colors.success }]} />
              <Text style={styles.breakdownText}>小费</Text>
            </View>
            <Text style={styles.breakdownValue}>¥{mockIncome.breakdown.tips.toLocaleString()}</Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${(mockIncome.breakdown.tips / total) * 100}%`,
                  backgroundColor: Colors.success,
                },
              ]}
            />
          </View>
        </View>
        {/* 奖励 */}
        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <View style={styles.breakdownLabel}>
              <View style={[styles.dot, { backgroundColor: Colors.birdie }]} />
              <Text style={styles.breakdownText}>奖励</Text>
            </View>
            <Text style={styles.breakdownValue}>¥{mockIncome.breakdown.bonus}</Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${(mockIncome.breakdown.bonus / total) * 100}%`,
                  backgroundColor: Colors.birdie,
                },
              ]}
            />
          </View>
        </View>
      </Card>

      {/* 最近记录 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>最近记录</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>查看全部</Text>
          </TouchableOpacity>
        </View>
        {mockIncome.records.map((record) => (
          <View key={record.id} style={styles.recordItem}>
            <View style={styles.recordInfo}>
              <Text style={styles.recordTitle}>
                {record.type} - {record.player}
              </Text>
              <Text style={styles.recordTime}>{record.time}</Text>
            </View>
            <Text style={styles.recordAmount}>+¥{record.amount}</Text>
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
  topNav: {
    padding: Spacing.md,
    paddingTop: 60,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  // 收入概览
  incomeCard: {
    backgroundColor: Colors.primary,
  },
  incomeHeader: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  incomeLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  incomeValue: {
    fontSize: 40,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginVertical: Spacing.sm,
  },
  incomeGrowth: {
    fontSize: FontSize.sm,
    color: Colors.success,
  },
  incomeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  incomeItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  incomeItemValue: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  incomeItemLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 卡片
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  viewAll: {
    fontSize: FontSize.md,
    color: Colors.accent,
  },
  // 收入构成
  breakdownItem: {
    marginBottom: Spacing.md,
  },
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  breakdownLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  breakdownText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
  },
  breakdownValue: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.textPrimary,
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
  // 记录
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  recordInfo: {},
  recordTitle: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  recordTime: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  recordAmount: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.success,
  },
});
