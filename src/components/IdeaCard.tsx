import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';
import { Idea } from '../types';
import { useIdeasStore } from '../store/useIdeasStore';
import Toast from 'react-native-toast-message';
import * as Device from 'expo-device';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface IdeaCardProps {
  idea: Idea;
  deviceId: string;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, deviceId }) => {
  const { isDark } = useDarkMode();
  const colors = isDark ? darkColors : lightColors;
  const [expanded, setExpanded] = useState(false);
  const upvoteIdea = useIdeasStore((state) => state.upvoteIdea);
  const alreadyVoted = idea.votedBy.includes(deviceId);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const handleUpvote = () => {
    if (alreadyVoted) {
      Toast.show({
        type: 'info',
        text1: 'Already voted',
        text2: 'You can only vote once per idea.',
      });
      return;
    }
    upvoteIdea(idea.id, deviceId);
    Toast.show({
      type: 'success',
      text1: 'Voted! 👍',
      text2: `You upvoted "${idea.name}"`,
    });
  };

  const handleShare = () => {
    const message = `🚀 Check out this startup idea: ${idea.name}\n"${idea.tagline}"\nRating: ${idea.rating}/100\nVotes: ${idea.votes}`;
    Share.share({
      message: message,
      title: 'Share Idea',
    }).catch((err) => console.log(err));
  };

  const renderRightActions = () => (
    <TouchableOpacity
      style={[styles.shareAction, { backgroundColor: colors.primary }]}
      onPress={handleShare}
    >
      <Ionicons name="share-social" size={24} color="#fff" />
      <Text style={styles.shareText}>Share</Text>
    </TouchableOpacity>
  );

  // Rating colour
  let ratingColor = colors.textSecondary;
  if (idea.rating >= 70) ratingColor = '#4CAF50';
  else if (idea.rating >= 40) ratingColor = '#FF9800';
  else ratingColor = '#F44336';

  return (
    <GestureHandlerRootView>
      <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
        <View style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
          <View style={styles.headerRow}>
            <Text style={[styles.name, { color: colors.text }]}>{idea.name}</Text>
            <Text style={[styles.rating, { color: ratingColor }]}>{idea.rating}%</Text>
          </View>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>{idea.tagline}</Text>
          <Text style={[styles.description, { color: colors.text }]} numberOfLines={expanded ? undefined : 2}>
            {idea.description}
          </Text>
          <TouchableOpacity onPress={toggleExpand}>
            <Text style={[styles.readMore, { color: colors.primary }]}>
              {expanded ? 'Read less' : 'Read more'}
            </Text>
          </TouchableOpacity>
          <View style={styles.footer}>
            <View style={styles.votesContainer}>
              <TouchableOpacity onPress={handleUpvote} disabled={alreadyVoted}>
                <Ionicons
                  name={alreadyVoted ? 'heart' : 'heart-outline'}
                  size={24}
                  color={alreadyVoted ? colors.secondary : colors.textSecondary}
                />
              </TouchableOpacity>
              <Text style={[styles.voteCount, { color: colors.text }]}>{idea.votes}</Text>
            </View>
            <TouchableOpacity onPress={handleShare} style={styles.shareIcon}>
              <Ionicons name="share-social-outline" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>
      </Swipeable>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    flex: 1,
  },
  rating: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 10,
  },
  tagline: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    marginTop: 4,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  readMore: {
    marginTop: 6,
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  votesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voteCount: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  shareIcon: {
    padding: 6,
  },
  shareAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    borderRadius: 12,
    marginVertical: 8,
    marginRight: 16,
  },
  shareText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    marginTop: 2,
  },
});
