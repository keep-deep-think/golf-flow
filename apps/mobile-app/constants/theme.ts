/**
 * GolfFlow 应用主题配置
 * 颜色、间距、圆角等样式常量
 */

// 品牌配色
export const Colors = {
  primary: '#1B4332',
  primaryLight: '#2D6A4F',
  secondary: '#9CA3AF',
  accent: '#F97316',
  accentLight: '#FB923C',

  // 背景色
  bgDark: '#0F1F17',
  bgCard: '#1A2E24',
  bgLight: '#F8FAFC',

  // 文字色
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textDark: '#1E293B',

  // 状态色
  success: '#22C55E',
  warning: '#EAB308',
  danger: '#EF4444',
  birdie: '#FFD700',

  // 奖牌色
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

// 间距
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// 圆角
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
};

// 字体大小
export const FontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 32,
  hero: 48,
};

// 阴影 (React Native)
export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
};

// 通用样式
export const CommonStyles = {
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    margin: Spacing.md,
    ...Shadow.md,
  },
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
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.full,
  },
  btnPrimary: {
    backgroundColor: Colors.primary,
  },
  btnAccent: {
    backgroundColor: Colors.accent,
  },
  btnText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: '500',
  },
};
