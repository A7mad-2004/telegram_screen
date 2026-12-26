import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Chat, Message } from '@/types';
import { formatChatDate } from '@/utils/format';

type Props = {
  chat: Chat;
  onPress: () => void;
};

// صف واحد بقائمة المحادثات: الصورة، الاسم، آخر رسالة، الوقت والعدادات.
export function ChatRow({ chat, onPress }: Props) {
  const { getChatName, getLastMessage, getUser } = useAppStore();
  const name = getChatName(chat);
  const lastMessage: Message | undefined = getLastMessage(chat.id);

  // النص الرمادي تحت الاسم
  let preview = 'No messages yet';
  let sender = ''; // بالجروبات بنبين مين بعت آخر رسالة
  if (lastMessage) {
    preview = lastMessage.text;
    if (lastMessage.kind === 'image') {
      preview = '🖼 ' + lastMessage.text;
    }
    if (chat.type === 'group' && lastMessage.kind !== 'system') {
      if (lastMessage.senderId === 'me') {
        sender = 'You: ';
      } else {
        const user = getUser(lastMessage.senderId);
        sender = user.name.split(' ')[0] + ': '; // الاسم الأول بس
      }
    }
  }

  const sentByMe = lastMessage && lastMessage.senderId === 'me' && lastMessage.kind !== 'system';

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Avatar name={name} color={chat.avatarColor} />

      <View style={styles.middle}>
        {/* السطر الأول: الاسم + الوقت */}
        <View style={styles.line}>
          <AppText bold numberOfLines={1} style={styles.name}>
            {name}
          </AppText>
          {chat.muted && <Icon name="volume_off" size={16} color={COLORS.textSecondary} />}

          {sentByMe && (
            <Icon
              name={lastMessage.status === 'read' ? 'done_all' : 'check'}
              size={18}
              color={COLORS.online}
            />
          )}
          {lastMessage && (
            <AppText variant="caption" secondary>
              {formatChatDate(lastMessage.createdAt)}
            </AppText>
          )}
        </View>

        {/* السطر الثاني: آخر رسالة + عداد الرسائل أو علامة التثبيت */}
        <View style={styles.line}>
          <AppText secondary numberOfLines={1} style={styles.preview}>
            <AppText color={COLORS.primary}>{sender}</AppText>
            {preview}
          </AppText>

          {chat.unread ? (
            <View
              style={[styles.badge, { backgroundColor: chat.muted ? COLORS.mutedBadge : COLORS.primary }]}>
              <AppText variant="caption" color="#FFFFFF" bold>
                {chat.unread}
              </AppText>
            </View>
          ) : (
            chat.pinned && <Icon name="push_pin" size={18} color={COLORS.textSecondary} />
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  middle: {
    flex: 1,
    gap: 4,
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.separator,
  },
  line: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { flex: 1 },
  preview: { flex: 1 },
  badge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    paddingHorizontal: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
