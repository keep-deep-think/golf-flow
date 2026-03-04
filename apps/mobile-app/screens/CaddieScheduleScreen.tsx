/**
 * 球童端排班页面
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockSchedule } from '../data/mockData';

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

interface Props {
  onNavigate: (screen: string) => void;
}

export default function CaddieScheduleScreen({ onNavigate }: Props) {
  const [year, setYear] = useState(mockSchedule.year);
  const [month, setMonth] = useState(mockSchedule.month);

  // 生成日历数据
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const prevMonthDays = new Date(year, month - 1, 0).getDate();

  // 填充上月末几天
  const calendarDays: { day: number; type: 'prev' | 'current' | 'next'; status?: string }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({ day: prevMonthDays - i, type: 'prev' });
  }
  // 当月
  for (let i = 1; i <= daysInMonth; i++) {
    const scheduleDay = mockSchedule.days.find((d) => d.day === i);
    calendarDays.push({ day: i, type: 'current', status: scheduleDay?.status });
  }
  // 填充下月初几天
  const remaining = 42 - calendarDays.length;
  for (let i = 1; i <= remaining; i++) {
    calendarDays.push({ day: i, type: 'next' });
  }

  const getCellStyle = (status?: string) => {
    switch (status) {
      case 'scheduled':
        return styles.scheduled;
      case 'rest':
        return styles.rest;
      case 'today':
        return styles.today;
      default:
        return {};
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* 顶部返回导航 */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => onNavigate('caddie-home')}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>我的排班</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* 月份选择 */}
      <Card>
        <View style={styles.monthSelector}>
          <TouchableOpacity onPress={() => setMonth(Math.max(1, month - 1))}>
            <Text style={styles.navBtn}>←</Text>
          </TouchableOpacity>
          <Text style={styles.monthTitle}>
            {year}年{month}月
          </Text>
          <TouchableOpacity onPress={() => setMonth(Math.min(12, month + 1))}>
            <Text style={styles.navBtn}>→</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* 本月统计 */}
      <Card>
        <Text style={styles.cardTitle}>本月统计</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: Colors.accent }]}>{mockSchedule.scheduled}</Text>
            <Text style={styles.statLabel}>已排班</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockSchedule.rest}</Text>
            <Text style={styles.statLabel}>休息日</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: Colors.success }]}>{mockSchedule.pending}</Text>
            <Text style={styles.statLabel}>待排班</Text>
          </View>
        </View>
      </Card>

      {/* 日历 */}
      <Card>
        {/* 星期头 */}
        <View style={styles.weekRow}>
          {WEEKDAYS.map((d) => (
            <Text key={d} style={styles.weekDay}>
              {d}
            </Text>
          ))}
        </View>
        {/* 日期网格 */}
        <View style={styles.calendarGrid}>
          {calendarDays.map((item, index) => (
            <View key={index} style={[styles.dayCell, item.type !== 'current' && styles.dayCellOther, getCellStyle(item.status)]}>
              <Text style={[styles.dayText, item.type !== 'current' && styles.dayTextOther, item.status === 'today' && styles.dayTextToday]}>{item.day}</Text>
            </View>
          ))}
        </View>
        {/* 图例 */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
            <Text style={styles.legendText}>已排班</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
            <Text style={styles.legendText}>休息</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.accent }]} />
            <Text style={styles.legendText}>今天</Text>
          </View>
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
  // 月份选择
  monthSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navBtn: {
    fontSize: 20,
    color: Colors.textSecondary,
    padding: Spacing.sm,
  },
  monthTitle: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  // 卡片标题
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  // 统计
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 日历
  weekRow: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  weekDay: {
    flex: 1,
    textAlign: 'center',
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    padding: Spacing.sm,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  dayCellOther: {
    opacity: 0.3,
  },
  dayText: {
    fontSize: FontSize.md,
    color: Colors.textPrimary,
    width: 32,
    height: 32,
    textAlign: 'center',
    lineHeight: 32,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  dayTextOther: {
    color: Colors.textSecondary,
  },
  dayTextToday: {
    fontWeight: '700',
  },
  // 状态样式
  scheduled: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
  },
  rest: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.sm,
  },
  today: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.sm,
  },
  // 图例
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 4,
  },
  legendText: {
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
  },
});
