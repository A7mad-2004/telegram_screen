import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Header } from '@/components/ui/header';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { MediaItem, SharedFile, SharedLink } from '@/types';
import { formatChatDate } from '@/utils/format';

const TABS = ['Media', 'Files', 'Links'];

// الشاشة 10: الوسائط المشتركة (الـ id هو رقم المحادثة: خاصة أو جروب)
export default function SharedMediaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { media, files, links, getChat, getChatName } = useAppStore();
  const [tab, setTab] = useState('Media');
  const screenWidth = useWindowDimensions().width;

  // بس الأشياء اللي تابعة لهالمحادثة
  const chatMedia = media.filter((item: MediaItem) => item.chatId === id);
  const chatFiles = files.filter((file: SharedFile) => file.chatId === id);
  const chatLinks = links.filter((link: SharedLink) => link.chatId === id);

  const photoSize = screenWidth / 3; // 3 صور بكل سطر

  return (
    <Screen>
      <Header title="Shared Media" subtitle={getChatName(getChat(id))} />

      {/* التبويبات الثلاثة */}
      <View style={styles.tabs}>
        {TABS.map((name) => (
          <Pressable
            key={name}
            onPress={() => setTab(name)}
            style={[styles.tab, tab === name && styles.activeTab]}>
            <AppText bold color={tab === name ? '#FFFFFF' : '#FFFFFFAA'}>
              {name}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* تبويب Media: شبكة صور */}
      {tab === 'Media' && (
        <FlatList
          key="media" // لازم key جديد لأن عدد الأعمدة مختلف
          data={chatMedia}
          numColumns={3}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<EmptyText text="No photos in this chat" />}
          renderItem={({ item }) => (
            <Pressable onPress={() => router.push({ pathname: '/viewer/[id]', params: { id: item.id } })}>
              <Image
                source={{ uri: item.uri }}
                style={{ width: photoSize, height: photoSize, borderWidth: 1, borderColor: '#FFFFFF' }}
                contentFit="cover"
              />
            </Pressable>
          )}
        />
      )}

      {/* تبويب Files: قائمة ملفات */}
      {tab === 'Files' && (
        <FlatList
          key="files"
          data={chatFiles}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<EmptyText text="No files in this chat" />}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.square}>
                <Icon name="description" color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <AppText bold numberOfLines={1}>
                  {item.name}
                </AppText>
                <AppText variant="caption" secondary>
                  {item.size + ' · ' + formatChatDate(item.createdAt)}
                </AppText>
              </View>
            </View>
          )}
        />
      )}

      {/* تبويب Links: معاينة الروابط */}
      {tab === 'Links' && (
        <FlatList
          key="links"
          data={chatLinks}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<EmptyText text="No links in this chat" />}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.square}>
                <AppText variant="large" color="#FFFFFF">
                  {item.title[0]}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText bold>{item.title}</AppText>
                <AppText variant="caption" secondary numberOfLines={2}>
                  {item.description}
                </AppText>
                <AppText variant="caption" color={COLORS.primary}>
                  {item.url}
                </AppText>
              </View>
            </View>
          )}
        />
      )}
    </Screen>
  );
}

// نص رمادي بيطلع لما التبويب فاضي
function EmptyText({ text }: { text: string }) {
  return (
    <AppText secondary style={styles.empty}>
      {text}
    </AppText>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', backgroundColor: COLORS.primary },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: { borderBottomColor: '#FFFFFF' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  square: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: { textAlign: 'center', marginTop: 40 },
});
