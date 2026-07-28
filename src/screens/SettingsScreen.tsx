import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';

export default function SettingsScreen() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const colors = isDark ? darkColors : lightColors;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
        <Switch
          value={isDark}
          onValueChange={toggleDarkMode}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={isDark ? '#fff' : '#fff'}
        />
      </View>
      <View style={[styles.card, { backgroundColor: colors.card, marginTop: 16 }]}>
        <Text style={[styles.label, { color: colors.text }]}>Version 1.0.0</Text>
        <Text style={[styles.subtext, { color: colors.textSecondary }]}>
          Built with ❤️ using React Native & Expo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
  subtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
});
