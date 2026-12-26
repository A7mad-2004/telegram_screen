import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'; // نسخة بتشتغل صح مع الكيبورد على أندرويد

import { Composer } from '@/components/chat/composer';
import { MessageList } from '@/components/chat/message-list';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { Screen } from '@/components/ui/screen';
import { useAppStore } from '@/store/app-store';

// الشاشة 8: المحادثة الخاصة
export default function PrivateChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // رقم (id) المحادثة، جاي من الشاشة اللي قبل
  const { getChat, getUser, sendMessage } = useAppStore();

  const chat = getChat(id);
  const user = getUser(chat.userId);

  // الضغط على الاسم بالشريط العلوي بيفتح بروفايل الشخص (الشاشة 9)
  function openProfile() {
    router.push({ pathname: '/profile/[id]', params: { id: id } });
  }

  return (
    <Screen>
      <Header
        title={user.name}
        subtitle={user.status}
        avatar={<Avatar name={user.name} color={chat.avatarColor} size={40} />}
        onTitlePress={openProfile}
      />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <MessageList chatId={id} />
        <Composer onSend={(text) => sendMessage(id, text)} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
