import { FlatList, View } from 'react-native';

import { ChatNote } from '@/components/chat/chat-note';
import { MessageBubble } from '@/components/chat/message-bubble';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Message } from '@/types';
import { buildChatItems, ChatItem } from '@/utils/chat-items';

type Props = {
  chatId: string;
  showSenders?: boolean; // true بالجروبات: بنعرض اسم وصورة كل مرسل
};

// كل رسائل المحادثة، وبين كل يوم ويوم في فاصل تاريخ.
// بتستخدمها المحادثة الخاصة (الشاشة 8) ومحادثة الجروب (الشاشة 12).
export function MessageList({ chatId, showSenders }: Props) {
  const { messages, getUser } = useAppStore();

  const chatMessages = messages.filter((message: Message) => message.chatId === chatId);
  const items = buildChatItems(chatMessages);

  function renderItem(item: ChatItem) {
    // فاصل تاريخ مثل "Today"
    if (item.dateLabel) {
      return <ChatNote text={item.dateLabel} />;
    }

    const message = item.message!;

    // ملاحظة نظام مثل "أنشأت المجموعة"
    if (message.kind === 'system') {
      return <ChatNote text={message.text} />;
    }

    // بالجروبات، رسائل الناس الثانيين بيبين مين بعتها
    if (showSenders && message.senderId !== 'me') {
      const sender = getUser(message.senderId);
      return <MessageBubble message={message} senderName={sender.name} senderColor={sender.avatarColor} />;
    }

    return <MessageBubble message={message} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.chatBackground }}>
      {/* inverted بتخلي القائمة تبلش من تحت، عشان آخر رسالة تبين */}
      <FlatList
        inverted
        data={[...items].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderItem(item)}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}
