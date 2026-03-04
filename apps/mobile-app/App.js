import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';

import { BottomTab } from './components';
import CaddieHomeScreen from './screens/CaddieHomeScreen';
import CaddieIncomeScreen from './screens/CaddieIncomeScreen';
import CaddieProfileScreen from './screens/CaddieProfileScreen';
import CaddieScheduleScreen from './screens/CaddieScheduleScreen';
import CaddieScoringScreen from './screens/CaddieScoringScreen';
import LoginScreen from './screens/LoginScreen';
import PlayerHomeScreen from './screens/PlayerHomeScreen';
import PlayerLeaderboardScreen from './screens/PlayerLeaderboardScreen';
import PlayerProfileScreen from './screens/PlayerProfileScreen';
import PlayerScoringScreen from './screens/PlayerScoringScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const handleLogin = (role) => {
    if (role === 'player') {
      setCurrentScreen('player-home');
    } else {
      setCurrentScreen('caddie-home');
    }
  };

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
  };

  const handleLogout = () => {
    setCurrentScreen('login');
  };

  const role = currentScreen.startsWith('caddie') ? 'caddie' : 'player';

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      // Player Screens
      case 'player-home':
        return <PlayerHomeScreen onNavigate={handleNavigate} />;
      case 'player-leaderboard':
        return <PlayerLeaderboardScreen onNavigate={handleNavigate} />;
      case 'player-scoring':
        return <PlayerScoringScreen onNavigate={handleNavigate} />;
      case 'player-profile':
        return <PlayerProfileScreen onNavigate={handleNavigate} onLogout={handleLogout} />;
      // Caddie Screens
      case 'caddie-home':
        return <CaddieHomeScreen onNavigate={handleNavigate} />;
      case 'caddie-scoring':
        return <CaddieScoringScreen onNavigate={handleNavigate} />;
      case 'caddie-income':
        return <CaddieIncomeScreen onNavigate={handleNavigate} />;
      case 'caddie-schedule':
        return <CaddieScheduleScreen onNavigate={handleNavigate} />;
      case 'caddie-profile':
        return <CaddieProfileScreen onNavigate={handleNavigate} onLogout={handleLogout} />;
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.contentContainer}>{renderScreen()}</View>
      {currentScreen !== 'login' && <BottomTab currentTab={currentScreen} onTabChange={handleNavigate} role={role} />}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#000', // Web background
    alignItems: 'center', // Center on web
  },
  contentContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 430, // Simulate mobile width on web
    backgroundColor: '#0F1F17', // Colors.bgDark
    overflow: 'hidden', // Clip content
  },
});
