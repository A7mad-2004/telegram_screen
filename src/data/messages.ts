import { Message } from '@/types';
import { minutesAgo } from '@/utils/format';

const DAY = 24 * 60; // عدد الدقايق باليوم

// بتعمل رسالة نصية عادية، عشان كل رسالة تنكتب بسطر واحد تحت.
// minutes = قبل كم دقيقة انبعتت الرسالة.
function textMessage(id: string, chatId: string, senderId: string, text: string, minutes: number) {
  const message: Message = {
    id: id,
    chatId: chatId,
    senderId: senderId,
    kind: 'text',
    text: text,
    createdAt: minutesAgo(minutes),
  };
  // رسائلي إلها علامات قراءة
  if (senderId === 'me') {
    message.status = 'read';
  }
  return message;
}

// كل رسائل كل المحادثات، من الأقدم للأحدث.
export const MESSAGES: Message[] = [
  // c1: Lina (مثبتة، 2 مش مقروءين)
  textMessage('m1', 'c1', 'u1', 'هلا! خلصت واجهات المشروع؟', DAY + 40),
  textMessage('m2', 'c1', 'me', 'تقريباً، ضايل شاشات الإعدادات بس 😅', DAY + 35),
  textMessage('m3', 'c1', 'u1', 'حلو! ابعتلي كم صورة للشاشات لما تخلص', DAY + 30),
  {
    id: 'm4',
    chatId: 'c1',
    senderId: 'u1',
    kind: 'image',
    mediaId: 'p1',
    text: 'المنظر من المكتبة اليوم',
    createdAt: minutesAgo(90),
  },
  textMessage('m5', 'c1', 'me', 'واو، بجنن!', 60),
  textMessage('m6', 'c1', 'u1', 'لسا متفقين نلتقي الساعة 5؟', 12),
  textMessage('m7', 'c1', 'u1', 'بقدر أجيب ملاحظات العرض معي', 10),

  // c2: Mobile Dev Team (جروب، 5 مش مقروءين)
  textMessage('m10', 'c2', 'u2', 'صباح الخير يا شباب! الاجتماع بعد 10 دقايق', DAY + 300),
  textMessage('m11', 'c2', 'u3', 'رفعت التصميم الجديد لفقاعات الرسائل', DAY + 290),
  textMessage('m12', 'c2', 'me', 'شكله ممتاز، براجعه بعد الغدا', DAY + 280),
  textMessage('m13', 'c2', 'u4', 'مين رح يصلح مشكلة الكيبورد على أندرويد؟', 120),
  textMessage('m14', 'c2', 'u7', 'أنا بستلمها 🙋‍♂️', 110),
  {
    id: 'm15',
    chatId: 'c2',
    senderId: 'u8',
    kind: 'image',
    mediaId: 'p2',
    text: 'معاينة الأيقونات الجديدة',
    createdAt: minutesAgo(80),
  },
  textMessage('m16', 'c2', 'u2', 'تذكروا: العرض يوم الخميس!', 30),
  textMessage('m17', 'c2', 'u3', 'حدا يبعت ملف البيانات التجريبية؟', 8),

  // c3: Tech Daily (قناة مكتومة). منشورات القنوات فيها مشاهدات وتفاعلات.
  {
    id: 'm20',
    chatId: 'c3',
    senderId: 'c3',
    kind: 'text',
    text: 'صباح الخير! خبر اليوم: إصدار جديد من أحد أشهر أُطر تطوير التطبيقات متعددة المنصات بيخلي التطبيقات تفتح أسرع وحجمها أصغر. المطوّرين بيحكوا إن سرعة الفتح تحسّنت لحد 30%. 🚀',
    createdAt: minutesAgo(6 * 60),
    views: 12400,
    reactions: [
      { emoji: '👍', count: 320 },
      { emoji: '🔥', count: 145 },
      { emoji: '🤯', count: 32 },
    ],
  },
  {
    id: 'm21',
    chatId: 'c3',
    senderId: 'c3',
    kind: 'image',
    mediaId: 'p3',
    text: 'مكتب محرّرنا لهالأسبوع. كيف شكل مكتبك إنت؟',
    createdAt: minutesAgo(45),
    views: 8900,
    reactions: [
      { emoji: '❤️', count: 410 },
      { emoji: '😍', count: 98 },
    ],
  },

  // c4: Omar (مكتومة، 3 مش مقروءين)
  textMessage('m30', 'c4', 'me', 'بتقدر تشوف سجلات السيرفر؟', 3 * DAY),
  textMessage('m31', 'c4', 'u2', 'أكيد، عطيني دقيقة', 3 * DAY - 5),
  textMessage('m32', 'c4', 'u2', 'لقيتها، كانت مشكلة مهلة الاتصال', 200),
  textMessage('m33', 'c4', 'u2', 'زدت الحد المسموح', 198),
  textMessage('m34', 'c4', 'u2', 'هلأ المفروض تمام 👍', 195),

  // c5: محادثة خاصة مع Sara
  textMessage('m40', 'c5', 'u3', 'بعتلك ملف التصميم', 2 * DAY),
  textMessage('m41', 'c5', 'me', 'يسلمو سارة! الألوان مظبوطة', 2 * DAY - 20),

  // c6: جروب Study Group CS
  textMessage('m50', 'c6', 'u10', 'الامتحان من الفصل 4 للفصل 7', 4 * DAY),
  textMessage('m51', 'c6', 'u5', 'في ورقة تدريب؟', 4 * DAY - 10),
  textMessage('m52', 'c6', 'u10', 'آه، برفعها الليلة', 4 * DAY - 15),

  // c7: محادثة خاصة مع Karim
  textMessage('m60', 'c7', 'u4', 'كورة يوم الجمعة؟', 5 * DAY),
  textMessage('m61', 'c7', 'me', 'أنا معكم ⚽', 5 * DAY - 3),

  // c8: Design Corner (قناة)
  {
    id: 'm70',
    chatId: 'c8',
    senderId: 'c8',
    kind: 'text',
    text: 'نصيحة اليوم: خلّي حجم الأزرار على أندرويد 48dp على الأقل عشان تنضغط بسهولة.',
    createdAt: minutesAgo(2 * DAY),
    views: 3100,
    reactions: [{ emoji: '👍', count: 87 }],
  },
  {
    id: 'm71',
    chatId: 'c8',
    senderId: 'c8',
    kind: 'image',
    mediaId: 'p4',
    text: 'ألوان باستيل هادية لتطبيقات القراءة.',
    createdAt: minutesAgo(8 * DAY),
    views: 2750,
    reactions: [
      { emoji: '😍', count: 64 },
      { emoji: '👏', count: 21 },
    ],
  },

  // c9: محادثة خاصة مع Noor
  {
    id: 'm80',
    chatId: 'c9',
    senderId: 'u5',
    kind: 'image',
    mediaId: 'p5',
    text: 'شوف صورة كلبي',
    createdAt: minutesAgo(9 * DAY),
  },
  textMessage('m81', 'c9', 'me', 'لقطة رهيبة!', 9 * DAY - 2),

  // c10: محادثة خاصة مع Ziad
  textMessage('m90', 'c10', 'u7', 'شفت المباراة مبارح؟', 12 * DAY),
];
