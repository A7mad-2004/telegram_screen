import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ChatRow } from '@/components/chats/chat-row';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Screen } from '@/components/ui/screen';
import { SearchHeader } from '@/components/ui/search-header';
import { SectionTitle } from '@/components/ui/section-title';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Chat, Message } from '@/types';
import { formatChatDate } from '@/utils/format';
import { openChat } from '@/utils/open-chat';

//   البحث
export default function SearchScreen() {
  const { chats, messages, getChat, getChatName } = useAppStore();
  const [query, setQuery] = useState('');

  const text = query.trim().toLowerCase();

  // المحادثات اللي اسمها فيه نص البحث
  const foundChats = chats.filter((chat: Chat) => {
    return getChatName(chat).toLowerCase().includes(text);
  });

  // الرسائل اللي فيها نص البحث (الأحدث أول)
  const foundMessages = messages
    .filter((message: Message) => message.kind !== 'system' && message.text.toLowerCase().includes(text))
    .reverse();

  // قبل ما يكتب إشي: نعرض جملة توضيحية
  if (text === '') {
    return (
      <Screen>
        <SearchHeader value={query} onChange={setQuery} />
        <AppText secondary style={styles.hint}>
          Search for chats, groups, channels and messages
        </AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <SearchHeader value={query} onChange={setQuery} />

      <ScrollView keyboardShouldPersistTaps="handled">
        {foundChats.length === 0 && foundMessages.length === 0 && (
          <AppText secondary style={styles.hint}>
            No results for &quot;{query}&quot;
          </AppText>
        )}

        {/* المجموعة 1: المحادثات */}
        {foundChats.length > 0 && <SectionTitle title="Chats" />}
        {foundChats.map((chat: Chat) => (
          <ChatRow key={chat.id} chat={chat} onPress={() => openChat(chat)} />
        ))}

        {/* المجموعة 2: الرسائل */}
        {foundMessages.length > 0 && <SectionTitle title="Messages" />}
        {foundMessages.map((message: Message) => {
          const chat = getChat(message.chatId);
          const name = getChatName(chat);
          return (
            <Pressable key={message.id} onPress={() => openChat(chat)} style={styles.messageRow}>
              <Avatar name={name} color={chat.avatarColor} size={46} />
              <View style={styles.messageText}>
                <View style={styles.line}>
                  <AppText bold numberOfLines={1} style={{ flex: 1 }}>
                    {name}
                  </AppText>
                  <AppText variant="caption" secondary>
                    {formatChatDate(message.createdAt)}
                  </AppText>
                </View>
                <AppText secondary numberOfLines={1}>
                  {message.text}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { textAlign: 'center', marginTop: 40, paddingHorizontal: 32 },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  messageText: {
    flex: 1,
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.separator,
  },
  line: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
