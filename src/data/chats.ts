import { AVATAR_COLORS } from '@/constants/colors';
import { Chat } from '@/types';

// المحادثات الخاصة والجروبات والقنوات اللي بتطلع بقائمة المحادثات (الشاشة 4).
// c1 مثبتة، c3 و c4 مكتومين، وفي كم وحدة عليها رسائل مش مقروءة.
export const CHATS: Chat[] = [
  { id: 'c1', type: 'private', userId: 'u1', avatarColor: AVATAR_COLORS[0], pinned: true, unread: 2 },
  {
    id: 'c2',
    type: 'group',
    title: 'Mobile Dev Team',
    memberIds: ['me', 'u2', 'u3', 'u4', 'u7', 'u8'],
    adminIds: ['u2'],
    description: 'تحديثات يومية لمشروع React Native تبعنا. شاركونا شو أنجزتوا!',
    avatarColor: AVATAR_COLORS[3],
    unread: 5,
  },
  {
    id: 'c3',
    type: 'channel',
    title: 'Tech Daily',
    description: 'أخبار تقنية قصيرة كل صباح: جوال، ويب، وذكاء اصطناعي.',
    subscribers: 18420,
    link: 'skylark.example/techdaily',
    avatarColor: AVATAR_COLORS[4],
    muted: true,
    unread: 12,
  },
  { id: 'c4', type: 'private', userId: 'u2', avatarColor: AVATAR_COLORS[1], muted: true, unread: 3 },
  { id: 'c5', type: 'private', userId: 'u3', avatarColor: AVATAR_COLORS[4] },
  {
    id: 'c6',
    type: 'group',
    title: 'Study Group CS',
    memberIds: ['me', 'u10', 'u5', 'u9', 'u13'],
    adminIds: ['u10'],
    description: 'ملخصات المواد، المواعيد، والتحضير للامتحانات.',
    avatarColor: AVATAR_COLORS[6],
  },
  { id: 'c7', type: 'private', userId: 'u4', avatarColor: AVATAR_COLORS[2] },
  {
    id: 'c8',
    type: 'channel',
    title: 'Design Corner',
    description: 'ألوان، تخطيطات، وأفكار واجهات لمصممي تطبيقات الجوال.',
    subscribers: 5230,
    link: 'skylark.example/designcorner',
    avatarColor: AVATAR_COLORS[5],
  },
  { id: 'c9', type: 'private', userId: 'u5', avatarColor: AVATAR_COLORS[5] },
  { id: 'c10', type: 'private', userId: 'u7', avatarColor: AVATAR_COLORS[7] },
];
