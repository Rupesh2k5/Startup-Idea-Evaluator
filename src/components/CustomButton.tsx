import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  gradientColors?: [string, string];
  disabled?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  style,
  gradientColors,
  disabled = false,
}) => {
  const { isDark } = useDarkMode();
  const themeColors = isDark ? darkColors : lightColors;
  const colors = gradientColors || [themeColors.gradientStart, themeColors.gradientEnd];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} disabled={disabled} style={[styles.wrapper, style]}>
      <LinearGradient colors={colors} style={styles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[styles.text, { color: '#fff' }]}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
  },
});
