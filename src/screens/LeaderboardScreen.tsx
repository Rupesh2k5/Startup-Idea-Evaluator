import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useIdeasStore } from '../store/useIdeasStore';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LeaderboardScreen() {
  const { isDark } = useDarkMode();
  const colors = isDark ? darkColors : lightColors;
  const topIdeas = useIdeasStore((state) => state.getTopIdeas('votes', 5));

  const getMedal = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  const getGradient = (index: number) => {
    if (index === 0) return ['#FFD700', '#FFA500'];
    if (index === 1) return ['#C0C0C0', '#A9A9A9'];
    if (index === 2) return ['#CD7F32', '#B87333'];
    return [colors.gradientStart, colors.gradientEnd];
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>🏆 Top Startup Ideas</Text>
      {topIdeas.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textSecondary }]}>No ideas yet. Submit one!</Text>
      ) : (
        <FlatList
          data={topIdeas}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => (
            <LinearGradient
              colors={getGradient(index) as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardGradient}
            >
              <View style={styles.cardContent}>
                <Text style={styles.medal}>{getMedal(index)}</Text>
                <View style={styles.info}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <Text style={styles.cardTagline}>{item.tagline}</Text>
                  <View style={styles.stats}>
                    <Ionicons name="heart" size={16} color="#fff" />
                    <Text style={styles.statText}>{item.votes} votes</Text>
                    <Text style={[styles.statText, { marginLeft: 12 }]}>⭐ {item.rating}%</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  title: { fontSize: 26, fontFamily: 'Poppins-Bold', textAlign: 'center', marginBottom: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, fontFamily: 'Inter-Regular' },
  list: { paddingHorizontal: 16, paddingBottom: 40 },
  cardGradient: {
    borderRadius: 16,
    marginBottom: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medal: {
    fontSize: 36,
    marginRight: 16,
    width: 50,
    textAlign: 'center',
  },
  info: { flex: 1 },
  cardName: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#fff',
  },
  cardTagline: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#fff',
    opacity: 0.9,
    marginVertical: 4,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statText: {
    color: '#fff',
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    marginLeft: 4,
  },
});
