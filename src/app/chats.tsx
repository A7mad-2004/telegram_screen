import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList } from 'react-native';

import { ChatRow } from '@/components/chats/chat-row';
import { SideMenu } from '@/components/chats/side-menu';
import { Fab } from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { APP_NAME } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Chat } from '@/types';
import { openChat } from '@/utils/open-chat';

//   قائمة المحادثات
export default function ChatsScreen() {
  const { chats, getLastMessage, markRead } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);

  // وقت آخر رسالة بالمحادثة (0 إذا المحادثة فاضية)
  function lastTime(chat: Chat) {
    const message = getLastMessage(chat.id);
    if (!message) return 0;
    return new Date(message.createdAt).getTime();
  }

  // المحادثات المثبتة أول، وبعدها الأحدث فوق
  const sortedChats = [...chats].sort((a: Chat, b: Chat) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return lastTime(b) - lastTime(a);
  });

  function onChatPress(chat: Chat) {
    markRead(chat.id); // فتح المحادثة بيشيل عداد الرسائل غير المقروءة
    openChat(chat);
  }

  return (
    <Screen>
      <Header
        title={APP_NAME}
        left={<IconButton icon="menu" color="#FFFFFF" onPress={() => setMenuOpen(true)} />}
        right={<IconButton icon="search" color="#FFFFFF" onPress={() => router.push('/search')} />}
      />

      <FlatList
        data={sortedChats}
        keyExtractor={(chat) => chat.id}
        renderItem={({ item }) => <ChatRow chat={item} onPress={() => onChatPress(item)} />}
      />

      {/* زر القلم = رسالة جديدة (الشاشة 7) */}
      <Fab icon="edit" onPress={() => router.push('/new-message')} />

      <SideMenu visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </Screen>
  );
}
