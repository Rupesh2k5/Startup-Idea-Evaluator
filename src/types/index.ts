export interface Idea {
  id: string;
  name: string;
  tagline: string;
  description: string;
  rating: number;        // 0-100
  votes: number;
  votedBy: string[];     // device IDs that upvoted
  createdAt: number;
}

export type SortOption = 'rating' | 'votes';
