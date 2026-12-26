import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { Message, Reaction } from '@/types';
import { formatCount, formatTime } from '@/utils/format';

type Props = {
  post: Message;
  channelName: string;
};

// منشور واحد بالقناة: الاسم، صورة (اختياري)، النص، التفاعلات، المشاهدات والوقت.
export function ChannelPost({ post, channelName }: Props) {
  const { media, toggleReaction } = useAppStore();

  let photo = null;
  if (post.mediaId) {
    photo = media.find((item: { id: string }) => item.id === post.mediaId);
  }

  return (
    <View style={styles.card}>
      {photo && (
        <Pressable onPress={() => router.push({ pathname: '/viewer/[id]', params: { id: photo.id } })}>
          <Image source={{ uri: photo.uri }} style={styles.photo} contentFit="cover" />
        </Pressable>
      )}

      <View style={styles.body}>
        <AppText bold color={COLORS.primary}>
          {channelName}
        </AppText>
        {post.text !== '' && <AppText>{post.text}</AppText>}

        {/* أزرار التفاعل: التفاعل تبعي بيكون أزرق */}
        {post.reactions && (
          <View style={styles.reactions}>
            {post.reactions.map((reaction: Reaction) => (
              <Pressable
                key={reaction.emoji}
                onPress={() => toggleReaction(post.id, reaction.emoji)}
                style={[styles.reaction, reaction.mine && styles.myReaction]}>
                <AppText>{reaction.emoji}</AppText>
                <AppText variant="caption" bold color={reaction.mine ? '#FFFFFF' : COLORS.primary}>
                  {formatCount(reaction.count)}
                </AppText>
              </Pressable>
            ))}
          </View>
        )}

        {/* المشاهدات + الوقت */}
        <View style={styles.meta}>
          <Icon name="visibility" size={16} color={COLORS.textSecondary} />
          <AppText variant="caption" secondary>
            {formatCount(post.views || 0) + '   ' + formatTime(post.createdAt)}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bubbleIn,
    borderRadius: 12,
    marginHorizontal: 10,
    marginVertical: 4,
    overflow: 'hidden',
  },
  photo: { width: '100%', height: 260 },
  body: { padding: 10, gap: 6 },
  reactions: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  reaction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#E6F0FA',
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  myReaction: { backgroundColor: COLORS.primary },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-end' },
});
