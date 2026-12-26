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
import { formatSubscribers } from '@/utils/format';

// الشاشة 17: معلومات القناة
export default function ChannelInfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // رقم (id) القناة
  const { getChat, toggleMute } = useAppStore();

  const channel = getChat(id);

  return (
    <Screen>
      <Header title="Channel Info" />

      <ScrollView>
        {/* صورة القناة واسمها وعدد المشتركين */}
        <View style={styles.top}>
          <Avatar name={channel.title} color={channel.avatarColor} size={96} />
          <AppText variant="large" color="#FFFFFF" style={styles.name}>
            {channel.title}
          </AppText>
          <AppText color="#FFFFFFCC">{formatSubscribers(channel.subscribers)}</AppText>
        </View>

        <SectionTitle title="Info" />
        {channel.description !== '' && <InfoRow value={channel.description} label="Description" />}
        <InfoRow value={'https://' + channel.link} label="Link" />
        <InfoRow value={String(channel.subscribers)} label="Subscribers" />

        {/* الإشعارات شغالة لما القناة مش مكتومة */}
        <SwitchRow
          icon="notifications"
          title="Notifications"
          value={!channel.muted}
          onChange={() => toggleMute(id)}
        />

        <SectionTitle title="Actions" />
        <ActionRow icon="arrow_back" title="Back to Feed" onPress={() => router.back()} />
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
