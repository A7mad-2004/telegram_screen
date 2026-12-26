import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ChannelPost } from '@/components/channel/channel-post';
import { ChatNote } from '@/components/chat/chat-note';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { Screen } from '@/components/ui/screen';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { ChatItem, buildChatItems } from '@/utils/chat-items';
import { Message } from '@/types';
import { formatSubscribers } from '@/utils/format';

// الشاشة 16: صفحة القناة
export default function ChannelScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // رقم (id) القناة
  const { messages, getChat, toggleMute } = useAppStore();

  const channel = getChat(id);
  if (!channel) return null; // (احتياط إذا القناة مش موجودة)

  const posts = messages.filter((message: Message) => message.chatId === id);
  const items = buildChatItems(posts);

  // الضغط على الاسم بالشريط العلوي بيفتح معلومات القناة (الشاشة 17)
  function openInfo() {
    router.push({ pathname: '/channel-info/[id]', params: { id: id } });
  }

  function renderItem(item: ChatItem) {
    if (item.dateLabel) return <ChatNote text={item.dateLabel} />;
    const post = item.message!;
    if (post.kind === 'system') return <ChatNote text={post.text} />;
    return <ChannelPost post={post} channelName={channel.title} />;
  }

  return (
    <Screen>
      <Header
        title={channel.title}
        subtitle={formatSubscribers(channel.subscribers)}
        avatar={<Avatar name={channel.title} color={channel.avatarColor} size={40} />}
        onTitlePress={openInfo}
      />

      <View style={{ flex: 1, backgroundColor: COLORS.chatBackground }}>
        <FlatList
          inverted
          data={[...items].reverse()}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => renderItem(item)}
          contentContainerStyle={{ paddingVertical: 8 }}
        />
      </View>

      {/* المشترك ما بيقدر يكتب بالقناة، بيقدر بس يكتمها */}
      <Pressable onPress={() => toggleMute(id)} style={styles.muteBar}>
        <AppText bold color={COLORS.primary}>
          {channel.muted ? 'UNMUTE' : 'MUTE'}
        </AppText>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muteBar: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
});
