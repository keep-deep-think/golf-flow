/**
 * 球员端记分页面
 */
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Avatar, Button, Card } from '../components';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';
import { mockGroupPlayers, mockHoles } from '../data/mockData';

interface Props {
  onNavigate: (screen: string) => void;
}

export default function PlayerScoringScreen({ onNavigate }: Props) {
  const [currentHole, setCurrentHole] = useState(9);
  const [showAppeal, setShowAppeal] = useState(false);

  const hole = mockHoles[currentHole - 1];
  // 计算前9洞合计 (以第一个球员为例)
  const front9Scores = mockGroupPlayers[0].scores.slice(0, 9);
  const front9Total = front9Scores.filter((s) => s !== null).reduce((a, b) => a + (b || 0), 0);
  const front9Par = mockHoles.slice(0, 9).reduce((a, h) => a + h.par, 0);
  const front9Diff = front9Total - front9Par;

  // 获取成绩颜色
  const getScoreColor = (score: number | null, par: number) => {
    if (score === null) return Colors.textPrimary;
    if (score < par) return Colors.birdie;
    if (score > par) return Colors.danger;
    return Colors.textPrimary;
  };

  return (
    <ScrollView style={styles.container}>
      {/* 顶部返回导航 */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => onNavigate('player-home')}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>记分卡</Text>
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
          const score = player.scores[currentHole - 1];
          return (
            <View key={player.id} style={styles.playerRow}>
              <Avatar name={player.name} color={player.avatarColor} size="md" />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerHandicap}>差点 {player.handicap}</Text>
              </View>
              <Text style={[styles.playerScore, { color: getScoreColor(score, hole.par) }]}>{score ?? '—'}</Text>
            </View>
          );
        })}
      </Card>

      {/* 记分卡概览 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>记分卡</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.appealBtn} onPress={() => setShowAppeal(true)}>
              <Ionicons name="alert-circle-outline" size={14} color={Colors.textSecondary} />
              <Text style={styles.appealText}>申诉</Text>
            </TouchableOpacity>
            <Text style={styles.hint}>前9洞</Text>
          </View>
        </View>
        <View style={styles.scorecard}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((h) => {
            const score = mockGroupPlayers[0].scores[h - 1];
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

      {/* 电子签名 */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>电子签名确认</Text>
        </View>
        <View style={styles.signatureArea}>
          <Text style={styles.signatureHint}>请在此区域签名</Text>
        </View>
        <View style={styles.confirmRow}>
          <Ionicons name="checkbox" size={20} color={Colors.primary} />
          <Text style={styles.confirmText}>我确认上述成绩真实有效</Text>
        </View>
      </Card>

      {/* 提交按钮 */}
      <View style={styles.submitArea}>
        <Button title="确认并提交签名" variant="accent" size="lg" fullWidth onPress={() => onNavigate('player-home')} />
      </View>

      <View style={{ height: 100 }} />

      {/* Birdie 弹窗 */}
      <Modal visible={false} transparent animationType="fade">
        <View style={styles.birdiePopup}>
          <Text style={styles.birdieIcon}>️</Text>
          <Text style={styles.birdieTitle}>BIRDIE!</Text>
          <Text style={styles.birdieText}>李总 在第9洞打出小鸟球！</Text>
          <Button title="太棒了！" variant="accent" size="lg" onPress={() => {}} />
        </View>
      </Modal>

      {/* 申诉弹窗 */}
      <Modal visible={showAppeal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.appealModal}>
            <Text style={styles.appealTitle}>成绩申诉</Text>
            <Text style={styles.appealLabel}>有异议的球洞</Text>
            <View style={styles.selectWrapper}>
              <Text style={styles.selectValue}>第{currentHole}洞 (当前)</Text>
            </View>
            <Text style={styles.appealLabel}>申诉理由/正确成绩</Text>
            <View style={styles.textareaWrapper}>
              <Text style={styles.textareaPlaceholder}>例如:第9洞我应该是4杆，记成了5杆...</Text>
            </View>
            <View style={styles.appealActions}>
              <Button title="取消" variant="outline" style={{ flex: 1 }} onPress={() => setShowAppeal(false)} />
              <Button title="提交申诉" variant="accent" style={{ flex: 1 }} onPress={() => setShowAppeal(false)} />
            </View>
          </View>
        </View>
      </Modal>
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  appealBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: 4,
  },
  appealText: {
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
  playerScore: {
    fontSize: 28,
    fontWeight: '700',
    width: 48,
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
  // 签名区
  signatureArea: {
    height: 120,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  signatureHint: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  confirmText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  // 提交
  submitArea: {
    padding: Spacing.md,
  },
  // 申诉弹窗
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appealModal: {
    width: '90%',
    maxWidth: 320,
    backgroundColor: '#fff',
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
  appealTitle: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: Spacing.lg,
  },
  appealLabel: {
    fontSize: FontSize.md,
    color: '#4B5563',
    marginBottom: Spacing.sm,
  },
  selectWrapper: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
  },
  selectValue: {
    fontSize: FontSize.md,
    color: Colors.textDark,
  },
  textareaWrapper: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    height: 100,
    marginBottom: Spacing.lg,
  },
  textareaPlaceholder: {
    fontSize: FontSize.md,
    color: '#9CA3AF',
  },
  appealActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  // Birdie Popup
  birdiePopup: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  birdieIcon: {
    fontSize: 80,
    marginBottom: Spacing.lg,
  },
  birdieTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.birdie,
    marginBottom: Spacing.md,
  },
  birdieText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
});
