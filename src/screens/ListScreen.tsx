import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useIdeasStore } from '../store/useIdeasStore';
import { IdeaCard } from '../components/IdeaCard';
import { SortOption } from '../types';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';
import * as Device from 'expo-device';
import Toast from 'react-native-toast-message';

export default function ListScreen() {
  const { isDark } = useDarkMode();
  const colors = isDark ? darkColors : lightColors;
  const [deviceId, setDeviceId] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('votes');
  const [refreshing, setRefreshing] = useState(false);

  const ideas = useIdeasStore((state) => state.getSortedIdeas(sortBy));
  const clearAll = useIdeasStore((state) => state.clearAll);

  useEffect(() => {
    // Get a unique device ID (fallback)
    const id = Device.osBuildId || Device.modelName || 'anonymous-device';
    setDeviceId(id);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // Just simulate refresh (store already has data)
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleClear = () => {
    clearAll();
    Toast.show({
      type: 'info',
      text1: 'Cleared all ideas',
    });
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        No ideas yet. Be the first to submit! 🚀
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.sortContainer, { borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'votes' && styles.activeSort]}
          onPress={() => setSortBy('votes')}
        >
          <Text style={[styles.sortText, { color: sortBy === 'votes' ? colors.primary : colors.textSecondary }]}>
            Most Votes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.sortButton, sortBy === 'rating' && styles.activeSort]}
          onPress={() => setSortBy('rating')}
        >
          <Text style={[styles.sortText, { color: sortBy === 'rating' ? colors.primary : colors.textSecondary }]}>
            Highest Rating
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Text style={{ color: colors.secondary }}>Clear</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={ideas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <IdeaCard idea={item} deviceId={deviceId} />}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sortContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  sortButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
  },
  activeSort: {
    backgroundColor: '#6C63FF20',
  },
  sortText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  clearButton: {
    marginLeft: 'auto',
    padding: 6,
  },
  list: { paddingVertical: 8, paddingBottom: 80 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
});
