import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ContactRow } from '@/components/contacts/contact-row';
import { ActionRow } from '@/components/ui/action-row';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { InfoRow } from '@/components/ui/info-row';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

// الشاشة 13: معلومات الجروب
export default function GroupInfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // رقم (id) الجروب
  const { getChat, getUser } = useAppStore();

  const group = getChat(id);
  const memberCount = group.memberIds.length + ' members';

  function openSharedMedia() {
    router.push({ pathname: '/media/[id]', params: { id: id } });
  }

  return (
    <Screen>
      <Header title="Group Info" />

      <ScrollView>
        {/* صورة الجروب واسمه وعدد الأعضاء */}
        <View style={styles.top}>
          <Avatar name={group.title} color={group.avatarColor} size={96} />
          <AppText variant="large" color="#FFFFFF" style={styles.name}>
            {group.title}
          </AppText>
          <AppText color="#FFFFFFCC">{memberCount}</AppText>
        </View>

        {group.description !== '' && <InfoRow value={group.description} label="Description" />}
        <ActionRow icon="photo_library" title="Shared Media" onPress={openSharedMedia} />

        {/* قائمة الأعضاء، والمشرف جنبه كلمة "admin" */}
        <SectionTitle title={memberCount} />
        {group.memberIds.map((memberId: string) => {
          const member = getUser(memberId);
          const isAdmin = group.adminIds.includes(memberId);
          return <ContactRow key={memberId} user={member} label={isAdmin ? 'admin' : undefined} />;
        })}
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
