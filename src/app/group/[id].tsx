import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'; // نسخة بتشتغل صح مع الكيبورد على أندرويد

import { Composer } from '@/components/chat/composer';
import { MessageList } from '@/components/chat/message-list';
import { Avatar } from '@/components/ui/avatar';
import { Header } from '@/components/ui/header';
import { Screen } from '@/components/ui/screen';
import { useAppStore } from '@/store/app-store';

// الشاشة 12: محادثة الجروب
export default function GroupChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // رقم (id) الجروب
  const { getChat, getUser, sendMessage } = useAppStore();

  const group = getChat(id);
  if (!group) return null; // (احتياط إذا الجروب مش موجود)

  // نعد كم عضو متصل (online)
  let onlineCount = 0;
  for (const memberId of group.memberIds) {
    if (getUser(memberId).status === 'online') onlineCount++;
  }
  const subtitle = group.memberIds.length + ' members, ' + onlineCount + ' online';

  // الضغط على الاسم بالشريط العلوي بيفتح معلومات الجروب (الشاشة 13)
  function openInfo() {
    router.push({ pathname: '/group-info/[id]', params: { id: id } });
  }

  return (
    <Screen>
      <Header
        title={group.title}
        subtitle={subtitle}
        avatar={<Avatar name={group.title} color={group.avatarColor} size={40} />}
        onTitlePress={openInfo}
      />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <MessageList chatId={id} showSenders />
        <Composer onSend={(text) => sendMessage(id, text)} />
      </KeyboardAvoidingView>
    </Screen>
  );
}
