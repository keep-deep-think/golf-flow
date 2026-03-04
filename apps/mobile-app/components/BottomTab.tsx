import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors, Spacing } from '../constants/theme';

interface BottomTabProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  role: 'player' | 'caddie';
}

export function BottomTab({ currentTab, onTabChange, role }: BottomTabProps) {
  const tabs =
    role === 'player'
      ? [
          { key: 'player-home', label: '首页', icon: 'home' },
          { key: 'player-scoring', label: '记分', icon: 'create' },
          { key: 'player-leaderboard', label: '排行', icon: 'stats-chart' },
          { key: 'player-profile', label: '我的', icon: 'person' },
        ]
      : [
          { key: 'caddie-home', label: '工作台', icon: 'grid' },
          { key: 'caddie-scoring', label: '记分', icon: 'create' },
          { key: 'caddie-schedule', label: '排班', icon: 'calendar' },
          { key: 'caddie-profile', label: '我的', icon: 'person' },
        ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity key={tab.key} style={styles.tabItem} onPress={() => onTabChange(tab.key)}>
          <Ionicons name={currentTab === tab.key ? tab.icon : (`${tab.icon}-outline` as any)} size={24} color={currentTab === tab.key ? Colors.accent : Colors.textSecondary} />
          <Text style={[styles.tabLabel, currentTab === tab.key && styles.activeLabel]}>{tab.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.bgCard,
    paddingBottom: Spacing.lg, // Safe area
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  activeLabel: {
    color: Colors.accent,
  },
});
