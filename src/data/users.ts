import { AVATAR_COLORS } from '@/constants/colors';
import { User } from '@/types';

// كل الأشخاص وهميين.

// المستخدم اللي مسجل دخول (بيطلع بالإعدادات). رسائله الـ senderId تبعها "me".
export const ME: User = {
  id: 'me',
  name: 'Yousef Saleh',
  username: 'yousef_saleh',
  phone: '+970 59 000 1234',
  status: 'online',
  bio: 'Mobile developer in training',
  avatarColor: AVATAR_COLORS[3],
};

export const USERS: User[] = [
  { id: 'u1', name: 'Lina Haddad', username: 'lina_h', phone: '+970 59 111 2233', status: 'online', bio: 'Coffee, code and books ☕', avatarColor: AVATAR_COLORS[0] },
  { id: 'u2', name: 'Omar Khalil', username: 'omar_k', phone: '+970 56 222 3344', status: 'last seen recently', bio: 'Backend engineer', avatarColor: AVATAR_COLORS[1] },
  { id: 'u3', name: 'Sara Mansour', username: 'sara_m', phone: '+962 79 333 4455', status: 'last seen 2 hours ago', bio: 'UI/UX designer', avatarColor: AVATAR_COLORS[4] },
  { id: 'u4', name: 'Karim Nabil', username: 'karim_n', phone: '+20 10 444 5566', status: 'online', avatarColor: AVATAR_COLORS[2] },
  { id: 'u5', name: 'Noor Aziz', username: 'noor_a', phone: '+966 50 555 6677', status: 'last seen yesterday', bio: 'Photographer 📷', avatarColor: AVATAR_COLORS[5] },
  { id: 'u6', name: 'Hana Saleem', username: 'hana_s', phone: '+971 50 666 7788', status: 'last seen recently', avatarColor: AVATAR_COLORS[6] },
  { id: 'u7', name: 'Ziad Fares', username: 'ziad_f', phone: '+961 70 777 8899', status: 'online', bio: 'Football and mobile games', avatarColor: AVATAR_COLORS[7] },
  { id: 'u8', name: 'Maya Daher', username: 'maya_d', phone: '+970 59 888 9900', status: 'last seen 5 minutes ago', avatarColor: AVATAR_COLORS[0] },
  { id: 'u9', name: 'Adam Rami', username: 'adam_r', phone: '+90 532 999 0011', status: 'last seen a week ago', avatarColor: AVATAR_COLORS[3] },
  { id: 'u10', name: 'Rana Qasem', username: 'rana_q', phone: '+974 55 123 4567', status: 'online', bio: 'Teaching assistant', avatarColor: AVATAR_COLORS[4] },
  { id: 'u11', name: 'Tariq Hamdan', username: 'tariq_h', phone: '+965 66 234 5678', status: 'last seen recently', avatarColor: AVATAR_COLORS[1] },
  { id: 'u12', name: 'Bilal Yassin', username: 'bilal_y', phone: '+49 151 345 6789', status: 'last seen 3 days ago', avatarColor: AVATAR_COLORS[2] },
  { id: 'u13', name: 'Dana Khoury', username: 'dana_k', phone: '+44 7700 456 789', status: 'online', avatarColor: AVATAR_COLORS[5] },
  { id: 'u14', name: 'Faris Odeh', username: 'faris_o', phone: '+1 202 555 0147', status: 'last seen recently', avatarColor: AVATAR_COLORS[6] },
];
