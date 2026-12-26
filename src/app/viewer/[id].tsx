import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { IconButton } from '@/components/ui/icon-button';
import { useAppStore } from '@/store/app-store';
import { MediaItem } from '@/types';
import { formatChatDate, formatTime } from '@/utils/format';

// الشاشة 11: عارض الصور (الـ id هو رقم الصورة)
export default function MediaViewerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { media, getUser, getChat, getChatName } = useAppStore();
  const insets = useSafeAreaInsets();

  // كل صور نفس المحادثة، عشان نقدر نتنقل بينهم
  const firstPhoto = media.find((item: MediaItem) => item.id === id);
  const photos = media.filter((item: MediaItem) => item.chatId === firstPhoto.chatId);

  // رقم الصورة المعروضة هلأ (بنبلش بالصورة اللي انضغطت)
  const [index, setIndex] = useState(photos.indexOf(firstPhoto));
  const photo: MediaItem = photos[index];

  // المرسل يا إما شخص، يا إما القناة نفسها لصور القنوات
  let senderName = 'You';
  if (photo.senderId !== 'me') {
    const user = getUser(photo.senderId);
    senderName = user ? user.name : getChatName(getChat(photo.senderId));
  }

  const isFirst = index === 0;
  const isLast = index === photos.length - 1;

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar style="light" />

      {/* فوق: رجوع للمعرض، والمرسل والتاريخ، والعداد */}
      <View style={styles.top}>
        <IconButton icon="arrow_back" color="#FFFFFF" onPress={() => router.back()} />
        <View style={{ flex: 1 }}>
          <AppText bold color="#FFFFFF">
            {senderName}
          </AppText>
          <AppText variant="caption" color="#FFFFFFAA">
            {formatChatDate(photo.createdAt) + ' at ' + formatTime(photo.createdAt)}
          </AppText>
        </View>
        <AppText color="#FFFFFFAA" style={styles.counter}>
          {index + 1 + ' of ' + photos.length}
        </AppText>
      </View>

      {/* الصورة بحجمها الكامل */}
      <Image source={{ uri: photo.uri }} style={styles.photo} contentFit="contain" />

      {/* تحت: التعليق والأسهم */}
      {photo.caption && (
        <AppText color="#FFFFFF" style={styles.caption}>
          {photo.caption}
        </AppText>
      )}
      <View style={styles.arrows}>
        <View style={{ opacity: isFirst ? 0.3 : 1 }}>
          <IconButton icon="chevron_left" color="#FFFFFF" onPress={() => !isFirst && setIndex(index - 1)} />
        </View>
        <View style={{ opacity: isLast ? 0.3 : 1 }}>
          <IconButton icon="chevron_right" color="#FFFFFF" onPress={() => !isLast && setIndex(index + 1)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4, height: 56 },
  counter: { paddingRight: 12 },
  photo: { flex: 1 },
  caption: { textAlign: 'center', paddingHorizontal: 24, paddingTop: 12 },
  arrows: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 8 },
});
