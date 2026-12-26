import { router } from 'expo-router';

import { Chat } from '@/types';

// بتفتح الشاشة المناسبة للمحادثة وبتبعتلها الـ id:
// المحادثة الخاصة للشاشة 8، الجروب للشاشة 12، القناة للشاشة 16.
export function openChat(chat: Chat) {
  if (chat.type === 'group') {
    router.push({ pathname: '/group/[id]', params: { id: chat.id } });
  } else if (chat.type === 'channel') {
    router.push({ pathname: '/channel/[id]', params: { id: chat.id } });
  } else {
    router.push({ pathname: '/chat/[id]', params: { id: chat.id } });
  }
}
