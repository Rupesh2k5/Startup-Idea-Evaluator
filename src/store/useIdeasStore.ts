import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Idea, SortOption } from '../types';

interface IdeasState {
  ideas: Idea[];
  addIdea: (idea: Omit<Idea, 'id' | 'votes' | 'votedBy' | 'createdAt'>) => void;
  upvoteIdea: (id: string, deviceId: string) => void;
  getTopIdeas: (by: 'votes' | 'rating', limit?: number) => Idea[];
  getSortedIdeas: (sortBy: SortOption) => Idea[];
  clearAll: () => void;
}

export const useIdeasStore = create<IdeasState>()(
  persist(
    (set, get) => ({
      ideas: [],
      addIdea: (ideaData) => {
        const newIdea: Idea = {
          id: Date.now().toString(36) + Math.random().toString(36).substring(2),
          ...ideaData,
          votes: 0,
          votedBy: [],
          createdAt: Date.now(),
        };
        set((state) => ({ ideas: [newIdea, ...state.ideas] }));
      },
      upvoteIdea: (id, deviceId) => {
        set((state) => {
          const idea = state.ideas.find((i) => i.id === id);
          if (!idea) return state;
          if (idea.votedBy.includes(deviceId)) return state; // already voted
          return {
            ideas: state.ideas.map((i) =>
              i.id === id
                ? { ...i, votes: i.votes + 1, votedBy: [...i.votedBy, deviceId] }
                : i
            ),
          };
        });
      },
      getTopIdeas: (by, limit = 5) => {
        const sorted = [...get().ideas].sort((a, b) => (by === 'votes' ? b.votes - a.votes : b.rating - a.rating));
        return sorted.slice(0, limit);
      },
      getSortedIdeas: (sortBy) => {
        const { ideas } = get();
        if (sortBy === 'rating') {
          return [...ideas].sort((a, b) => b.rating - a.rating);
        } else {
          return [...ideas].sort((a, b) => b.votes - a.votes);
        }
      },
      clearAll: () => set({ ideas: [] }),
    }),
    {
      name: 'ideas-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
