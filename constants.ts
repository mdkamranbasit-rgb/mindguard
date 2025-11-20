import { UserCategory } from './types';
import { BookOpen, Briefcase, Heart, Tractor, Building2, Gavel, User } from 'lucide-react';

export const CATEGORY_ICONS: Record<UserCategory, any> = {
  [UserCategory.STUDENT]: BookOpen,
  [UserCategory.PROFESSIONAL]: Briefcase,
  [UserCategory.RELATIONSHIP]: Heart,
  [UserCategory.FARMER]: Tractor,
  [UserCategory.BUSINESS_OWNER]: Building2,
  [UserCategory.LEGAL]: Gavel,
  [UserCategory.OTHER]: User,
};

export const MOCK_VIDEOS = [
  { id: 1, title: "5 Minute Meditation", category: "Relaxation", thumbnail: "https://picsum.photos/300/200?random=1" },
  { id: 2, title: "Overcoming Burnout", category: "Education", thumbnail: "https://picsum.photos/300/200?random=2" },
  { id: 3, title: "Stand Up Comedy", category: "Humor", thumbnail: "https://picsum.photos/300/200?random=3" },
  { id: 4, title: "Nature Sounds", category: "Calm", thumbnail: "https://picsum.photos/300/200?random=4" },
];

export const MOCK_BLOGS = [
  { id: 1, title: "Finding Balance in Chaos", preview: "How I managed to organize my life...", image: "https://picsum.photos/100/100?random=5" },
  { id: 2, title: "The Power of No", preview: "Setting boundaries is essential...", image: "https://picsum.photos/100/100?random=6" },
];
