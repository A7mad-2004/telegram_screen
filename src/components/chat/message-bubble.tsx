import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Message } from '@/types';
import { formatTime } from '@/utils/format';

type Props = {
  message: Message;
  senderName?: string; // بالجروبات بس: الاسم فوق النص
  senderColor?: string; // بالجروبات بس: لون الاسم والصورة
};

// رسالة وحدة: رسائلي خضرا على اليمين، ورسائل غيري بيضا على اليسار.
export function MessageBubble({ message, senderName, senderColor }: Props) {
  const { media } = useAppStore();
  const isMine = message.senderId === 'me';

  // الصورة، إذا الرسالة فيها صورة
  let photo = null;
  if (message.mediaId) {
    photo = media.find((item: { id: string }) => item.id === message.mediaId);
  }

  return (
    <View style={[styles.row, isMine ? styles.right : styles.left]}>
      {/* بالجروبات: صورة صغيرة للمرسل جنب الفقاعة */}
      {senderName && <Avatar name={senderName} color={senderColor!} size={34} />}

      <View style={[styles.bubble, { backgroundColor: isMine ? COLORS.bubbleOut : COLORS.bubbleIn }]}>
        {senderName && (
          <AppText variant="caption" bold color={senderColor}>
            {senderName}
          </AppText>
        )}

        {/* الضغط على الصورة بيفتح عارض الصور (الشاشة 11) */}
        {photo && (
          <Pressable onPress={() => router.push({ pathname: '/viewer/[id]', params: { id: photo.id } })}>
            <Image source={{ uri: photo.uri }} style={styles.photo} contentFit="cover" />
          </Pressable>
        )}

        {message.text !== '' && <AppText>{message.text}</AppText>}

        {/* الوقت + علامات القراءة */}
        <View style={styles.meta}>
          <AppText variant="caption" color={isMine ? COLORS.bubbleOutTime : COLORS.textSecondary}>
            {formatTime(message.createdAt)}
          </AppText>
          {isMine && (
            <Icon
              name={message.status === 'read' ? 'done_all' : 'check'}
              size={16}
              color={COLORS.bubbleOutTime}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, paddingHorizontal: 8, marginVertical: 2 },
  left: { justifyContent: 'flex-start' },
  right: { justifyContent: 'flex-end' },
  bubble: {
    maxWidth: '78%',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 2,
  },
  photo: { width: 220, height: 260, borderRadius: 8, marginBottom: 4 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 3, alignSelf: 'flex-end' },
});
