// أنواع TypeScript اللي بيستخدمها كل التطبيق.
// كل البيانات وهمية ومحلية: ما في backend.

export type Country = {
  code: string; // رمز الدولة، مثلاً "PS"
  name: string;
  dialCode: string; // مثلاً "+970"
  flag: string; // علم الدولة
};

export type User = {
  id: string;
  name: string;
  username: string;
  phone: string;
  status: string; // مثلاً "online" أو "last seen recently"
  bio?: string;
  avatarColor: string;
};

export type ChatType = 'private' | 'group' | 'channel';

export type Chat = {
  id: string;
  type: ChatType;
  title?: string; // للجروبات والقنوات (المحادثة الخاصة بتاخذ اسم الشخص)
  userId?: string; // للمحادثات الخاصة بس
  memberIds?: string[]; // للجروبات بس
  adminIds?: string[]; // للجروبات بس
  description?: string; // للجروبات والقنوات
  subscribers?: number; // للقنوات بس
  link?: string; // للقنوات بس، الرابط العام
  avatarColor: string;
  pinned?: boolean;
  muted?: boolean;
  unread?: number;
};

export type Reaction = {
  emoji: string;
  count: number;
  mine?: boolean;
};

export type MessageKind = 'text' | 'image' | 'system';

export type Message = {
  id: string;
  chatId: string;
  senderId: string; // "me" يعني أنا
  kind: MessageKind;
  text: string;
  createdAt: string; // التاريخ كنص
  status?: 'sent' | 'read'; // لرسائلي بس
  mediaId?: string; // لرسائل ومنشورات الصور
  views?: number; // لمنشورات القنوات بس
  reactions?: Reaction[]; // لمنشورات القنوات بس
};

export type MediaItem = {
  id: string;
  chatId: string;
  senderId: string;
  uri: string;
  createdAt: string;
  caption?: string;
};

export type SharedFile = {
  id: string;
  chatId: string;
  name: string;
  size: string; // مكتوب جاهز، مثلاً "2.4 MB"
  createdAt: string;
};

export type SharedLink = {
  id: string;
  chatId: string;
  url: string;
  title: string;
  description: string;
  createdAt: string;
};

