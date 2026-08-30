export interface User {
  username: string;
  name: string;
  avatar: string;
}

export interface Story {
  id: string;
  username: string;
  avatar: string;
  hasUnseenStory: boolean;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
}

export interface Post {
  id: string;
  username: string;
  userAvatar: string;
  location?: string;
  timeAgo: string;
  imageUrl: string;
  likesCount: number;
  likedByUsername?: string;
  caption: string;
  commentsCount: number;
  topComments: Comment[];
  isVerified?: boolean;
}

export interface Suggestion {
  id: string;
  username: string;
  name: string;
  avatar: string;
  subtitle: string;
}

export const currentUser: User = {
  username: "outstar_dev",
  name: "Outstargram Developer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
};

export const mockStories: Story[] = [
  {
    id: "s0",
    username: "내 스토리",
    avatar: currentUser.avatar,
    hasUnseenStory: false,
  },
  {
    id: "s1",
    username: "design_daily",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: true,
  },
  {
    id: "s2",
    username: "coffee_vibes",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: true,
  },
  {
    id: "s3",
    username: "traveler_jiwon",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: true,
  },
  {
    id: "s4",
    username: "tech_insider",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: true,
  },
  {
    id: "s5",
    username: "seoul_eats",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: false,
  },
  {
    id: "s6",
    username: "nature_gallery",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: false,
  },
  {
    id: "s7",
    username: "architecture_kr",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    hasUnseenStory: true,
  },
];

export const mockPosts: Post[] = [
  {
    id: "p1",
    username: "seoul_eats",
    userAvatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    location: "성수동, 서울",
    timeAgo: "2시간 전",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80",
    likesCount: 1428,
    likedByUsername: "design_daily",
    caption: "오늘 오픈한 성수동 브런치 카페 🌿 주말 분위기 물씬 나는 인테리어와 디저트가 환상적이에요!",
    commentsCount: 42,
    isVerified: true,
    topComments: [
      { id: "c1", username: "minji_99", text: "와 여기 진짜 가보고 싶었는데 분위기 미쳤네요!! 🔥" },
      { id: "c2", username: "coffee_vibes", text: "커피 원두 어떤거 쓰는지 혹시 아시나요?" },
    ],
  },
  {
    id: "p2",
    username: "nature_gallery",
    userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    location: "제주도 서귀포시",
    timeAgo: "5시간 전",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80",
    likesCount: 3892,
    likedByUsername: "traveler_jiwon",
    caption: "노을이 아름다웠던 제주 바다 🌅 자연이 주는 선물 같은 풍경입니다. 다들 즐거운 주말 보내세요.",
    commentsCount: 89,
    topComments: [
      { id: "c3", username: "traveler_jiwon", text: "색감이 사진에 다 담기지 않을 정도로 멋졌어요!" },
    ],
  },
  {
    id: "p3",
    username: "design_daily",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    location: "Next.js & Tailwind Labs",
    timeAgo: "8시간 전",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    likesCount: 954,
    likedByUsername: "outstar_dev",
    caption: "3D 그래픽과 미니멀 UI의 조화 ✨ 디자인 시스템 구축 프로세스를 정리한 아티클이 프로필 링크에 업데이트 되었습니다.",
    commentsCount: 15,
    isVerified: true,
    topComments: [
      { id: "c4", username: "tech_insider", text: "아티클 바로 읽으러 갑니다! 항상 유익한 내용 감사해요." },
    ],
  },
];

export const mockSuggestions: Suggestion[] = [
  {
    id: "sug1",
    username: "code_master",
    name: "김코드",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    subtitle: "outstar_dev님 외 3명이 팔로우합니다",
  },
  {
    id: "sug2",
    username: "frontend_ui",
    name: "UI 스튜디오",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
    subtitle: "회원님을 위한 추천",
  },
  {
    id: "sug3",
    username: "minimal_space",
    name: "미니멀 인테리어",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    subtitle: "seoul_eats님이 팔로우합니다",
  },
  {
    id: "sug4",
    username: "daily_photo",
    name: "포토그래퍼 최작가",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
    subtitle: "회원님을 위한 추천",
  },
  {
    id: "sug5",
    username: "startup_life",
    name: "스타트업 라이프",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    subtitle: "인기 계정",
  },
];
