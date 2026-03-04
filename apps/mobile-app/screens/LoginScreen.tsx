/**
 * 登录/注册页面
 * 支持球员和球童两种角色选择
 */
import React, { useState } from 'react';
import { ImageBackground, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';

import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';

type UserRole = 'player' | 'caddie';

interface LoginScreenProps {
  onLogin: (role: UserRole) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [role, setRole] = useState<UserRole>('player');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);

  // 发送验证码
  const handleSendCode = () => {
    if (countdown > 0 || phone.length < 11) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 登录处理
  const handleLogin = () => {
    // 模拟登录成功
    console.log(`Login as ${role}`);
    onLogin(role);
  };

  return (
    <ImageBackground source={require('../assets/bg-login.jpg')} style={styles.background}>
      <View style={styles.overlay} />
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* 品牌区域 */}
          <View style={styles.brandArea}>
            <Text style={styles.brandLogo}>
              Golf<Text style={styles.brandAccent}>Flow</Text>
            </Text>
            <Text style={styles.brandSlogan}>Flow Through 18 Holes</Text>
          </View>

          {/* 登录表单 */}
          <View style={styles.form}>
            {/* 角色选择 */}
            <View style={styles.roleSelect}>
              <TouchableOpacity style={[styles.roleOption, role === 'player' && styles.roleActive]} onPress={() => setRole('player')}>
                <Text style={[styles.roleText, role === 'player' && styles.roleTextActive]}>我是球员</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.roleOption, role === 'caddie' && styles.roleActive]} onPress={() => setRole('caddie')}>
                <Text style={[styles.roleText, role === 'caddie' && styles.roleTextActive]}>我是球童</Text>
              </TouchableOpacity>
            </View>

            {/* 手机号输入 */}
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <Text style={styles.countryCode}>+86</Text>
                <TextInput
                  style={styles.input}
                  placeholder="请输入手机号码"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  maxLength={11}
                />
              </View>
            </View>

            {/* 验证码输入 */}
            <View style={styles.inputGroup}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="输入验证码"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  keyboardType="number-pad"
                  value={code}
                  onChangeText={setCode}
                  maxLength={6}
                />
                <TouchableOpacity onPress={handleSendCode} disabled={countdown > 0}>
                  <Text style={styles.verifyBtn}>{countdown > 0 ? `${countdown}s` : '获取验证码'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* 登录按钮 */}
            <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
              <Text style={styles.loginBtnText}>注册 / 登录</Text>
            </TouchableOpacity>

            {/* 第三方登录 */}
            <View style={styles.socialLogin}>
              <Text style={styles.socialLabel}>其他方式登录</Text>
              <View style={styles.socialIcons}>
                <TouchableOpacity style={styles.socialBtn}>
                  <Text style={styles.socialIcon}>💬</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn}>
                  <Text style={styles.socialIcon}>🍎</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* 用户协议 */}
          <Text style={styles.agreement}>
            登录即代表同意 <Text style={styles.link}>用户协议</Text> 和 <Text style={styles.link}>隐私政策</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 31, 23, 0.85)',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    padding: Spacing.xl,
  },
  // 品牌区域
  brandArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl * 2,
  },
  brandLogo: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  brandAccent: {
    color: Colors.accent,
  },
  brandSlogan: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.8)',
    marginTop: Spacing.sm,
    letterSpacing: 1,
  },
  // 表单
  form: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  // 角色选择
  roleSelect: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 4,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  roleOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  roleActive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  roleText: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.6)',
  },
  roleTextActive: {
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  // 输入框
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  countryCode: {
    paddingHorizontal: Spacing.md,
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.1)',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
  },
  verifyBtn: {
    color: Colors.accent,
    fontSize: FontSize.md,
    paddingHorizontal: Spacing.md,
  },
  // 登录按钮
  loginBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  loginBtnText: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: '600',
  },
  // 第三方登录
  socialLogin: {
    alignItems: 'center',
  },
  socialLabel: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.4)',
    marginBottom: Spacing.md,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  socialBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIcon: {
    fontSize: 24,
  },
  // 用户协议
  agreement: {
    textAlign: 'center',
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.4)',
    marginTop: Spacing.lg,
  },
  link: {
    color: Colors.accent,
  },
});
