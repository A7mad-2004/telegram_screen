import { minutesAgo } from '@/utils/format';
import { MediaItem, SharedFile, SharedLink } from '@/types';

const DAY = 24 * 60;

// صور تجريبية (بدها إنترنت). كلمة seed بتخلي كل صورة ثابتة ما تتغير.
function photo(name: string) {
  return 'https://picsum.photos/seed/' + name + '/900/1200';
}

// الصور اللي بتطلع بالوسائط المشتركة (الشاشة 10) وعارض الصور (الشاشة 11).
export const MEDIA: MediaItem[] = [
  { id: 'p1', chatId: 'c1', senderId: 'u1', uri: photo('skylark-library'), createdAt: minutesAgo(90), caption: 'المنظر من المكتبة اليوم' },
  { id: 'p6', chatId: 'c1', senderId: 'me', uri: photo('skylark-coffee'), createdAt: minutesAgo(3 * DAY), caption: 'استراحة دراسة ☕' },
  { id: 'p7', chatId: 'c1', senderId: 'u1', uri: photo('skylark-city'), createdAt: minutesAgo(6 * DAY) },
  { id: 'p8', chatId: 'c1', senderId: 'u1', uri: photo('skylark-park'), createdAt: minutesAgo(10 * DAY), caption: 'مشوار آخر الأسبوع' },
  { id: 'p2', chatId: 'c2', senderId: 'u8', uri: photo('skylark-icons'), createdAt: minutesAgo(80), caption: 'معاينة الأيقونات الجديدة' },
  { id: 'p9', chatId: 'c2', senderId: 'u3', uri: photo('skylark-desk'), createdAt: minutesAgo(2 * DAY) },
  { id: 'p10', chatId: 'c2', senderId: 'u4', uri: photo('skylark-board'), createdAt: minutesAgo(5 * DAY), caption: 'لوحة مهام الأسبوع' },
  { id: 'p3', chatId: 'c3', senderId: 'c3', uri: photo('skylark-setup'), createdAt: minutesAgo(45), caption: 'مكتب الأسبوع' },
  { id: 'p4', chatId: 'c8', senderId: 'c8', uri: photo('skylark-pastel'), createdAt: minutesAgo(8 * DAY), caption: 'ألوان باستيل هادية' },
  { id: 'p5', chatId: 'c9', senderId: 'u5', uri: photo('skylark-sunset'), createdAt: minutesAgo(9 * DAY), caption: 'غروب الشمس من البحر 🌅' },
  { id: 'p11', chatId: 'c9', senderId: 'u5', uri: photo('skylark-mountain'), createdAt: minutesAgo(11 * DAY) },
];

export const FILES: SharedFile[] = [
  { id: 'f1', chatId: 'c1', name: 'Presentation_Notes.pdf', size: '1.2 MB', createdAt: minutesAgo(2 * DAY) },
  { id: 'f2', chatId: 'c1', name: 'Project_Plan.docx', size: '348 KB', createdAt: minutesAgo(7 * DAY) },
  { id: 'f3', chatId: 'c2', name: 'api-mock.json', size: '24 KB', createdAt: minutesAgo(DAY) },
  { id: 'f4', chatId: 'c2', name: 'Design_System_v2.fig', size: '8.6 MB', createdAt: minutesAgo(3 * DAY) },
  { id: 'f5', chatId: 'c6', name: 'Practice_Sheet_Ch4-7.pdf', size: '2.1 MB', createdAt: minutesAgo(4 * DAY) },
];

// روابط وهمية على مواقع تجريبية.
export const LINKS: SharedLink[] = [
  { id: 'l1', chatId: 'c1', url: 'https://notes.example.com/ui-checklist', title: 'قائمة فحص الواجهات', description: 'أشياء لازم تتأكد منها قبل العرض.', createdAt: minutesAgo(DAY) },
  { id: 'l2', chatId: 'c2', url: 'https://docs.example.org/navigation', title: 'دليل التنقل', description: 'كيف بتشتغل الشاشات والتنقل بينها في تطبيقات الجوال.', createdAt: minutesAgo(2 * DAY) },
  { id: 'l3', chatId: 'c2', url: 'https://colors.example.net/palettes', title: 'لوحات ألوان', description: 'مجموعات ألوان جاهزة للتصاميم الفاتحة والداكنة.', createdAt: minutesAgo(6 * DAY) },
  { id: 'l4', chatId: 'c6', url: 'https://course.example.edu/exam-tips', title: 'نصائح للامتحان', description: 'كيف تحضّر للفصول من 4 لـ 7.', createdAt: minutesAgo(4 * DAY) },
];
