import { createContext, useContext, useState } from 'react';

import { AVATAR_COLORS } from '@/constants/colors';
import { CHATS } from '@/data/chats';
import { DEFAULT_COUNTRY } from '@/data/countries';
import { FILES, LINKS, MEDIA } from '@/data/media';
import { MESSAGES } from '@/data/messages';
import { ME, USERS } from '@/data/users';
import { Chat, Country, Message } from '@/types';

// هاد الملف فيه البيانات اللي بتشاركها الشاشات (زي قاعدة بيانات صغيرة بالذاكرة).
// بيبلش بالبيانات الوهمية، وبيرجع من الأول كل ما التطبيق يعيد تشغيله.

const AppContext = createContext<any>(null);

// بنلف فيه التطبيق كله عشان كل شاشة تقدر تستخدم البيانات.
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [chats, setChats] = useState<Chat[]>(CHATS);
  const [messages, setMessages] = useState<Message[]>(MESSAGES);

  // رقم الجوال اللي انكتب بالشاشة 2 (بيطلع بالشاشة 3)
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phoneNumber, setPhoneNumber] = useState('');

  // نعمل id جديد من الوقت الحالي، مثلاً "m1735200000000"
  function makeId(prefix: string) {
    return prefix + Date.now();
  }

  function randomColor() {
    const index = Math.floor(Math.random() * AVATAR_COLORS.length);
    return AVATAR_COLORS[index];
  }

  // نضيف رسالة بعتها أنا للمحادثة
  function sendMessage(chatId: string, text: string) {
    const newMessage: Message = {
      id: makeId('m'),
      chatId: chatId,
      senderId: 'me',
      kind: 'text',
      text: text,
      createdAt: new Date().toISOString(),
      status: 'sent',
    };
    setMessages([...messages, newMessage]);
  }

  // نشيل عداد الرسائل غير المقروءة
  function markRead(chatId: string) {
    const newChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return { ...chat, unread: 0 };
      }
      return chat;
    });
    setChats(newChats);
  }

  // نكتم المحادثة أو نلغي الكتم
  function toggleMute(chatId: string) {
    const newChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return { ...chat, muted: !chat.muted };
      }
      return chat;
    });
    setChats(newChats);
  }

  // نضيف أو نشيل تفاعلي على منشور القناة
  function toggleReaction(messageId: string, emoji: string) {
    const newMessages = messages.map((message) => {
      if (message.id !== messageId || !message.reactions) {
        return message;
      }
      const newReactions = message.reactions.map((reaction) => {
        if (reaction.emoji !== emoji) return reaction;
        if (reaction.mine) {
          return { ...reaction, count: reaction.count - 1, mine: false }; // نشيل تفاعلي
        }
        return { ...reaction, count: reaction.count + 1, mine: true }; // نضيف تفاعلي
      });
      return { ...message, reactions: newReactions };
    });
    setMessages(newMessages);
  }

  // نلاقي المحادثة الخاصة مع الشخص، أو نعمل وحدة جديدة
  function openPrivateChat(userId: string) {
    for (const chat of chats) {
      if (chat.type === 'private' && chat.userId === userId) {
        return chat.id;
      }
    }

    const newChat: Chat = {
      id: makeId('p'),
      type: 'private',
      userId: userId,
      avatarColor: randomColor(),
    };
    setChats([...chats, newChat]);
    return newChat.id;
  }

  // نعمل جروب جديد ونحطه أول القائمة
  function createGroup(title: string, memberIds: string[]) {
    const newGroup: Chat = {
      id: makeId('g'),
      type: 'group',
      title: title,
      memberIds: ['me', ...memberIds],
      adminIds: ['me'],
      description: '',
      avatarColor: randomColor(),
    };

    const firstMessage: Message = {
      id: makeId('m'),
      chatId: newGroup.id,
      senderId: 'me',
      kind: 'system',
      text: 'أنشأت المجموعة "' + title + '"',
      createdAt: new Date().toISOString(),
    };

    setChats([newGroup, ...chats]);
    setMessages([...messages, firstMessage]);
    return newGroup.id;
  }

  // نعمل قناة جديدة ونحطها أول القائمة
  function createChannel(title: string, description: string) {
    const newChannel: Chat = {
      id: makeId('ch'),
      type: 'channel',
      title: title,
      description: description,
      subscribers: 1,
      link: 'skylark.example/' + title.toLowerCase().replaceAll(' ', ''),
      avatarColor: randomColor(),
    };

    const firstMessage: Message = {
      id: makeId('m'),
      chatId: newChannel.id,
      senderId: 'me',
      kind: 'system',
      text: 'تم إنشاء القناة',
      createdAt: new Date().toISOString(),
    };

    setChats([newChannel, ...chats]);
    setMessages([...messages, firstMessage]);
    return newChannel.id;
  }

  // نلاقي شخص حسب الـ id (و "me" يعني أنا)
  function getUser(userId: string) {
    if (userId === 'me') return ME;
    return USERS.find((user) => user.id === userId);
  }

  // نلاقي محادثة حسب الـ id
  function getChat(chatId: string) {
    return chats.find((chat) => chat.id === chatId);
  }

  // المحادثة الخاصة اسمها اسم الشخص، والجروبات والقنوات إلها عنوان
  function getChatName(chat: Chat) {
    if (chat.type === 'private') {
      const user = getUser(chat.userId!);
      if (user) return user.name;
    }
    return chat.title || '';
  }

  // آخر رسالة بالمحادثة (الرسائل محفوظة من الأقدم للأحدث)
  function getLastMessage(chatId: string) {
    const chatMessages = messages.filter((message) => message.chatId === chatId);
    return chatMessages[chatMessages.length - 1];
  }

  // كل الإشي اللي بتقدر تستخدمه الشاشات
  const value = {
    me: ME,
    users: USERS,
    media: MEDIA,
    files: FILES,
    links: LINKS,
    chats,
    messages,
    country,
    setCountry,
    phoneNumber,
    setPhoneNumber,
    getUser,
    getChat,
    getChatName,
    getLastMessage,
    sendMessage,
    markRead,
    toggleMute,
    toggleReaction,
    openPrivateChat,
    createGroup,
    createChannel,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// بنستخدمها بأي شاشة هيك:  const { chats, sendMessage } = useAppStore();
export function useAppStore() {
  return useContext(AppContext);
}
