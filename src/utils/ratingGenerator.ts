// Generates a rating between 0-100 with some logic based on idea content
export const generateAIRating = (name: string, tagline: string, description: string): number => {
  const text = (name + ' ' + tagline + ' ' + description).toLowerCase();
  let score = 50; // base

  // Positive keywords
  const positiveWords = ['ai', 'blockchain', 'sustainable', 'green', 'health', 'education', 'fintech', 'future', 'disrupt', 'innovate'];
  const negativeWords = ['copy', 'clone', 'me too', 'boring', 'old'];

  positiveWords.forEach((word) => {
    if (text.includes(word)) score += 5;
  });
  negativeWords.forEach((word) => {
    if (text.includes(word)) score -= 5;
  });

  // Length bonus
  if (description.length > 100) score += 5;
  if (description.length > 200) score += 5;
  if (tagline.length > 20) score += 3;

  // Random jitter (to make it fun)
  score += Math.floor(Math.random() * 10) - 5;

  // Clamp
  return Math.min(100, Math.max(0, score));
};

export const getRatingFeedback = (rating: number): string => {
  if (rating >= 80) return '🚀 Amazing! Investors will love this!';
  if (rating >= 60) return '💡 Promising! Needs some polish.';
  if (rating >= 40) return '🤔 Interesting, but refine the pitch.';
  return '😅 Needs work. Try a different angle.';
};
