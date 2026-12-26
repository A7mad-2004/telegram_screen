import { router } from 'expo-router';
import { SectionList, StyleSheet } from 'react-native';

import { ContactRow } from '@/components/contacts/contact-row';
import { AppText } from '@/components/ui/app-text';
import { Header } from '@/components/ui/header';
import { Screen } from '@/components/ui/screen';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { User } from '@/types';

//  جهات الاتصال (مرتبة أبجدياً، وفوق كل مجموعة حرفها)
export default function ContactsScreen() {
  const { users, openPrivateChat } = useAppStore();

  // 1. نرتب جهات الاتصال حسب الاسم
  const sorted = [...users].sort((a: User, b: User) => a.name.localeCompare(b.name));

  // 2. نقسمهم لمجموعات حسب أول حرف: { title: 'A', data: [Adam] }, { title: 'B', ... }
  const sections: { title: string; data: User[] }[] = [];
  for (const user of sorted) {
    const letter = user.name[0].toUpperCase();
    const lastSection = sections[sections.length - 1];
    if (lastSection && lastSection.title === letter) {
      lastSection.data.push(user);
    } else {
      sections.push({ title: letter, data: [user] });
    }
  }

  // نفتح المحادثة الخاصة مع هالشخص (أو نعمل وحدة جديدة) ونبعت الـ id تبعها
  function onContactPress(user: User) {
    const chatId = openPrivateChat(user.id);
    router.push({ pathname: '/chat/[id]', params: { id: chatId } });
  }

  return (
    <Screen>
      <Header title="Contacts" subtitle={users.length + ' contacts'} />

      <SectionList
        sections={sections}
        keyExtractor={(user) => user.id}
        renderSectionHeader={({ section }) => (
          <AppText bold color={COLORS.primary} style={styles.letter}>
            {section.title}
          </AppText>
        )}
        renderItem={({ item }) => <ContactRow user={item} onPress={() => onContactPress(item)} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  letter: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
});
