/**
 * Card 卡片组件
 */
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { BorderRadius, Colors, Shadow, Spacing } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: boolean;
  highlighted?: boolean;
}

export function Card({ children, style, gradient, highlighted }: CardProps) {
  return <View style={[styles.card, gradient && styles.gradient, highlighted && styles.highlighted, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    margin: Spacing.md,
    marginTop: 0,
    ...Shadow.md,
  },
  gradient: {
    backgroundColor: Colors.primary,
  },
  highlighted: {
    borderWidth: 2,
    borderColor: Colors.accent,
  },
});
