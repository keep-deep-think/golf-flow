/**
 * 球童端记分页面（可编辑）
 */
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Avatar, Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockGroupPlayers, mockHoles } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function CaddieScoringScreen({ onNavigate }: Props) {
  const [currentHole, setCurrentHole] = useState(9);
  const [scores, setScores] = useState<{ [playerId: string]: (number | null)[] }>(
    mockGroupPlayers.reduce(
      (acc, p) => {
        acc[p.id] = [...p.scores];
        return acc;
      },
      {} as { [playerId: string]: (number | null)[] }
    )
  );

  const hole = mockHoles[currentHole - 1];

  // 调整成绩
  const adjustScore = (playerId: string, delta: number) => {
    setScores((prev) => {
      const playerScores = [...prev[playerId]];
      const current = playerScores[currentHole - 1] ?? hole.par;
      playerScores[currentHole - 1] = Math.max(1, current + delta);
      return { ...prev, [playerId]: playerScores };
    });
  };

  // 获取成绩颜色
  const getScoreColor = (score: number | null, par: number) => {
    if (score === null) return Colors.textPrimary;
    if (score < par) return Colors.birdie;
    if (score > par) return Colors.danger;
    return Colors.textPrimary;
  };

  // 提交成绩
  const handleSubmit = () => {
    Alert.alert('成功', '成绩已推送给相关球员', [{ text: '确定', onPress: () => onNavigate('caddie-home') }]);
  };

  // 计算前9洞合计
  const front9Total = scores[mockGroupPlayers[0].id]
    .slice(0, 9)
    .filter((s) => s !== null)
    .reduce((a, b) => a + (b || 0), 0);
  const front9Par = mockHoles.slice(0, 9).reduce((a, h) => a + h.par, 0);
  const front9Diff = front9Total - front9Par;

  return (
    <ScrollView style={styles.container}>
      {/* 顶部返回导航 */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => onNavigate('caddie-home')}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>记分面板</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* 当前球洞信息 */}
      <Card style={styles.holeCard}>
        <View style={styles.holeNav}>
          <TouchableOpacity onPress={() => setCurrentHole(Math.max(1, currentHole - 1))} disabled={currentHole === 1}>
            <Text style={[styles.navBtn, currentHole === 1 && styles.navBtnDisabled]}>◀</Text>
          </TouchableOpacity>
          <View style={styles.holeInfo}>
            <Text style={styles.holeNumber}>{currentHole}</Text>
            <Text style={styles.holeLabel}>当前球洞</Text>
          </View>
          <TouchableOpacity onPress={() => setCurrentHole(Math.min(18, currentHole + 1))} disabled={currentHole === 18}>
            <Text style={[styles.navBtn, currentHole === 18 && styles.navBtnDisabled]}>▶</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.holeStats}>
          <Text style={styles.holeStat}>
            标准杆: <Text style={styles.holeStatValue}>{hole.par}</Text>
          </Text>
          <Text style={styles.holeStat}>
            距离: <Text style={styles.holeStatValue}>{hole.distance}码</Text>
          </Text>
          <Text style={styles.holeStat}>
            难度: <Text style={styles.holeStatValue}>{hole.difficulty}</Text>
          </Text>
        </View>
      </Card>

      {/* 本组球员 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>本组球员</Text>
          <Text style={styles.hint}>点击输入成绩</Text>
        </View>
        {mockGroupPlayers.map((player) => {
          const score = scores[player.id][currentHole - 1];
          return (
            <View key={player.id} style={styles.playerRow}>
              <Avatar name={player.name} color={player.avatarColor} size="md" />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerHandicap}>差点 {player.handicap}</Text>
              </View>
              <View style={styles.scoreInput}>
                <TouchableOpacity style={styles.scoreBtn} onPress={() => adjustScore(player.id, -1)}>
                  <Text style={styles.scoreBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={[styles.scoreValue, { color: getScoreColor(score, hole.par) }]}>{score ?? '—'}</Text>
                <TouchableOpacity style={styles.scoreBtn} onPress={() => adjustScore(player.id, 1)}>
                  <Text style={styles.scoreBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </Card>

      {/* 记分卡概览 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>记分卡</Text>
          <Text style={styles.hint}>前9洞</Text>
        </View>
        <View style={styles.scorecard}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((h) => {
            const score = scores[mockGroupPlayers[0].id][h - 1];
            const par = mockHoles[h - 1].par;
            const isCurrent = h === currentHole;
            const isBirdie = score !== null && score < par;
            const isBogey = score !== null && score > par;
            return (
              <View key={h} style={[styles.holeCell, isCurrent && styles.holeCellActive]}>
                <Text style={styles.holeCellNumber}>{h}</Text>
                <View style={[styles.holeCellScore, isBirdie && styles.birdieScore, isBogey && styles.bogeyScore]}>
                  <Text style={[styles.holeCellScoreText, isBirdie && styles.birdieText]}>{score ?? '—'}</Text>
                </View>
              </View>
            );
          })}
        </View>
        <View style={styles.scoreSummary}>
          <Text style={styles.summaryLabel}>前9洞合计</Text>
          <Text style={styles.summaryValue}>
            {front9Total} 杆 ({front9Diff >= 0 ? '+' : ''}
            {front9Diff})
          </Text>
        </View>
      </Card>

      {/* 提交按钮 */}
      <View style={styles.submitArea}>
        <Button title="推送成绩给球员确认" variant="accent" size="lg" fullWidth onPress={handleSubmit} />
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
  // 球洞卡片
  holeCard: {
    alignItems: 'center',
  },
  holeNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
    marginBottom: Spacing.md,
  },
  navBtn: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  navBtnDisabled: {
    opacity: 0.3,
  },
  holeInfo: {
    alignItems: 'center',
  },
  holeNumber: {
    fontSize: FontSize.hero,
    fontWeight: '700',
    color: Colors.accent,
  },
  holeLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  holeStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  holeStat: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  holeStatValue: {
    color: Colors.textPrimary,
    fontWeight: '600',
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
  hint: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 球员行
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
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
  scoreInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  scoreBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreBtnText: {
    fontSize: 18,
    color: Colors.textPrimary,
  },
  scoreValue: {
    width: 48,
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  // 记分卡
  scorecard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  holeCell: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.sm,
  },
  holeCellActive: {
    backgroundColor: Colors.primary,
  },
  holeCellNumber: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  holeCellScore: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  holeCellScoreText: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  birdieScore: {
    backgroundColor: Colors.birdie,
  },
  birdieText: {
    color: Colors.bgDark,
  },
  bogeyScore: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  scoreSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  summaryLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  // 提交
  submitArea: {
    padding: Spacing.md,
  },
});
