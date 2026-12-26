import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ActionRow } from '@/components/ui/action-row';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { InfoRow } from '@/components/ui/info-row';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { SwitchRow } from '@/components/ui/switch-row';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

// الشاشة 9: بروفايل جهة الاتصال (الـ id هو رقم المحادثة الخاصة)
export default function ContactProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getChat, getUser, toggleMute } = useAppStore();

  const chat = getChat(id);
  const user = getUser(chat.userId);

  function openSharedMedia() {
    router.push({ pathname: '/media/[id]', params: { id: id } });
  }

  return (
    <Screen>
      <Header title="Contact Info" />

      <ScrollView>
        {/* صورة كبيرة والاسم والحالة */}
        <View style={styles.top}>
          <Avatar name={user.name} color={chat.avatarColor} size={96} />
          <AppText variant="large" color="#FFFFFF" style={styles.name}>
            {user.name}
          </AppText>
          <AppText color="#FFFFFFCC">{user.status}</AppText>
        </View>

        <SectionTitle title="Info" />
        <InfoRow value={user.phone} label="Mobile" />
        <InfoRow value={'@' + user.username} label="Username" />
        {user.bio && <InfoRow value={user.bio} label="Bio" />}

        {/* الإشعارات شغالة لما المحادثة مش مكتومة */}
        <SwitchRow
          icon="notifications"
          title="Notifications"
          value={!chat.muted}
          onChange={() => toggleMute(id)}
        />

        <SectionTitle title="Actions" />
        <ActionRow icon="chat" title="Send Message" onPress={() => router.back()} />
        <ActionRow icon="photo_library" title="Shared Media" onPress={openSharedMedia} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 24,
  },
  name: { marginTop: 12 },
});
