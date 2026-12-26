import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ActionRow } from '@/components/ui/action-row';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { InfoRow } from '@/components/ui/info-row';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

//  الإعدادات
export default function SettingsScreen() {
  const { me } = useAppStore();

  return (
    <Screen>
      <Header title="Settings" />

      <ScrollView>
        {/* صورتي واسمي وحالتي */}
        <View style={styles.top}>
          <Avatar name={me.name} color={me.avatarColor} size={80} />
          <View>
            <AppText variant="large" color="#FFFFFF">
              {me.name}
            </AppText>
            <AppText color="#FFFFFFCC">{me.status}</AppText>
          </View>
        </View>

        <SectionTitle title="Account" />
        <InfoRow value={me.phone} label="Tap to change phone number" />
        <InfoRow value={'@' + me.username} label="Username" />
        <InfoRow value={me.bio} label="Bio" />

        <SectionTitle title="Settings" />
        <ActionRow icon="notifications" title="Notifications and Sounds" />
        <ActionRow icon="lock" title="Privacy and Security" />
        <ActionRow icon="data_usage" title="Data and Storage" />
        {/* هاد الصف الوحيد اللي بيفتح شاشة بهالنموذج */}
        <ActionRow icon="palette" title="Chat Appearance" onPress={() => router.push('/appearance')} />
        <ActionRow icon="devices" title="Devices" />
        <ActionRow icon="language" title="Language" />

        <SectionTitle title="Help" />
        <ActionRow icon="chat" title="Ask a Question" />
        <ActionRow icon="help" title="FAQ" />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 24,
  },
});
