/**
 * Avatar 头像组件
 */
import React from 'react';
import { Image, ImageStyle, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { Colors, FontSize } from '../constants/theme';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  name?: string;
  uri?: string | null;
  color?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

const fontSizeMap = {
  sm: FontSize.sm,
  md: FontSize.lg,
  lg: FontSize.xl,
  xl: FontSize.xxxl,
};

export function Avatar({ name, uri, color, size = 'md', style }: AvatarProps) {
  const dimension = sizeMap[size];
  const fontSize = fontSizeMap[size];
  // 取名字第一个字
  const initial = name ? name.charAt(0) : '?';

  if (uri) {
    const imageStyle: ImageStyle = {
      ...styles.avatar,
      width: dimension,
      height: dimension,
      borderRadius: dimension / 2,
    };
    return <Image source={{ uri }} style={imageStyle} />;
  }

  return (
    <View
      style={[
        styles.avatar,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          backgroundColor: color || Colors.primary,
        },
        style,
      ]}
    >
      <Text style={[styles.initial, { fontSize }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
});
