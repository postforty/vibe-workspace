import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Memo {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface MemoStore {
  memos: Memo[];
  addMemo: (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateMemo: (id: string, updates: Partial<Memo>) => void;
  deleteMemo: (id: string) => void;
}

const mockMemos: Memo[] = [
  {
    id: '1',
    title: 'Quarterly Roadmap & Strategic Goals',
    content: 'Focused on streamlining the onboarding process and improving overall system reliability. We need to prioritize the core performance metrics before scaling the user base next quarter. Major milestones include...',
    tags: ['Project X'],
    createdAt: '2023-10-24T10:00:00Z',
    updatedAt: '2023-10-24T10:00:00Z',
  },
  {
    id: '2',
    title: 'App Design Revamp',
    content: 'Use indigo as the primary anchor with soft gray accents. Focus on whitespace and fluid typography.',
    tags: ['Ideas'],
    createdAt: '2023-10-26T08:00:00Z',
    updatedAt: '2023-10-26T08:00:00Z',
  },
  {
    id: '3',
    title: 'Weekend Grocery List',
    content: '- Oat milk\n- Sourdough bread\n- Avocados\n- Fresh roasted coffee beans',
    tags: ['Personal'],
    createdAt: '2023-10-25T18:00:00Z',
    updatedAt: '2023-10-25T18:00:00Z',
  },
  {
    id: '4',
    title: 'Meeting Notes: UX Audit',
    content: 'Feedback from the latest user testing session highlights friction in the payment flow. Need to investigate why users drop off at step 3.',
    tags: [],
    createdAt: '2023-10-21T14:30:00Z',
    updatedAt: '2023-10-21T14:30:00Z',
  },
  {
    id: '5',
    title: 'Tech Stack Decisions',
    content: 'Finalizing the shift to a headless CMS. Evaluating between contentful and strapi for our specific needs.',
    tags: ['Project X'],
    createdAt: '2023-10-20T09:15:00Z',
    updatedAt: '2023-10-20T09:15:00Z',
  }
];

export const useStore = create<MemoStore>()(
  persist(
    (set) => ({
      memos: mockMemos,
      addMemo: (memo) => set((state) => ({
        memos: [
          {
            ...memo,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          ...state.memos,
        ],
      })),
      updateMemo: (id, updates) => set((state) => ({
        memos: state.memos.map((memo) =>
          memo.id === id ? { ...memo, ...updates, updatedAt: new Date().toISOString() } : memo
        ),
      })),
      deleteMemo: (id) => set((state) => ({
        memos: state.memos.filter((memo) => memo.id !== id),
      })),
    }),
    {
      name: 'memos-storage',
    }
  )
);
