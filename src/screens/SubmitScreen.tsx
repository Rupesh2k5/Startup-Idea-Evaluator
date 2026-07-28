import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useIdeasStore } from '../store/useIdeasStore';
import { generateAIRating, getRatingFeedback } from '../utils/ratingGenerator';
import { CustomButton } from '../components/CustomButton';
import { useDarkMode } from '../hooks/useDarkMode';
import { lightColors, darkColors } from '../theme/colors';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

export default function SubmitScreen() {
  const { isDark } = useDarkMode();
  const colors = isDark ? darkColors : lightColors;
  const navigation = useNavigation();
  const addIdea = useIdeasStore((state) => state.addIdea);

  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !tagline.trim() || !description.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Missing fields',
        text2: 'Please fill in all fields.',
      });
      return;
    }

    setLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      const rating = generateAIRating(name, tagline, description);
      const feedback = getRatingFeedback(rating);
      addIdea({ name, tagline, description, rating });
      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Idea submitted!',
        text2: `AI Rating: ${rating}/100 – ${feedback}`,
        visibilityTime: 4000,
      });
      // Navigate to List tab
      navigation.navigate('List' as never);
      // Reset form
      setName('');
      setTagline('');
      setDescription('');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={60}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.title, { color: colors.text }]}>✨ Submit Your Startup Idea</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Our AI will evaluate your idea instantly!
        </Text>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.label, { color: colors.text }]}>Startup Name</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            value={name}
            onChangeText={setName}
            placeholder="e.g., EcoWash"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={[styles.label, { color: colors.text }]}>Tagline</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            value={tagline}
            onChangeText={setTagline}
            placeholder="A catchy one-liner"
            placeholderTextColor={colors.textSecondary}
          />

          <Text style={[styles.label, { color: colors.text }]}>Description</Text>
          <TextInput
            style={[styles.textArea, { borderColor: colors.border, color: colors.text }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your idea in detail..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />

          <CustomButton
            title={loading ? 'Analyzing...' : 'Submit Idea'}
            onPress={handleSubmit}
            disabled={loading}
            style={styles.submitButton}
          />
          {loading && <ActivityIndicator size="small" color={colors.primary} style={{ marginTop: 10 }} />}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontFamily: 'Poppins-Bold', marginBottom: 4 },
  subtitle: { fontSize: 14, fontFamily: 'Inter-Regular', marginBottom: 20 },
  card: {
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  label: { fontSize: 16, fontFamily: 'Inter-SemiBold', marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    minHeight: 120,
  },
  submitButton: { marginTop: 20 },
});
