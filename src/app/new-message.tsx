import { router } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

import { ContactRow } from '@/components/contacts/contact-row';
import { ActionRow } from '@/components/ui/action-row';
import { Header } from '@/components/ui/header';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { useAppStore } from '@/store/app-store';
import { User } from '@/types';

//   رسالة جديدة (بتنفتح من زر القلم)
export default function NewMessageScreen() {
  const { users, openPrivateChat } = useAppStore();

  const sorted = [...users].sort((a: User, b: User) => a.name.localeCompare(b.name));

  function onContactPress(user: User) {
    const chatId = openPrivateChat(user.id);
    router.push({ pathname: '/chat/[id]', params: { id: chatId } });
  }

  return (
    <Screen>
      <Header title="New Message" />

      <FlatList
        data={sorted}
        keyExtractor={(user) => user.id}
        // الزرين اللي فوق القائمة
        ListHeaderComponent={
          <View>
            <ActionRow icon="group" title="New Group" onPress={() => router.push('/new-group')} />
            <ActionRow icon="campaign" title="New Channel" onPress={() => router.push('/new-channel')} />
            <View style={styles.space} />
            <SectionTitle title="Contacts" />
          </View>
        }
        renderItem={({ item }) => <ContactRow user={item} onPress={() => onContactPress(item)} />}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  space: { height: 8 },
});
