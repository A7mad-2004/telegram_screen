// دوال مساعدة صغيرة بتستخدمها شاشات كثير.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// تاريخ "قبل كذا دقيقة". بنستخدمها بالبيانات الوهمية عشان الأوقات تضل جديدة.
export function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

// بترجع الوقت مثل "09:05"
export function formatTime(isoDate: string): string {
  const date = new Date(isoDate);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return hours + ':' + minutes;
}

// لقائمة المحادثات: الوقت إذا اليوم، وإلا التاريخ مثل "Dec 3".
export function formatChatDate(isoDate: string): string {
  const date = new Date(isoDate);
  const today = new Date();
  if (date.toDateString() === today.toDateString()) {
    return formatTime(isoDate);
  }
  return MONTHS[date.getMonth()] + ' ' + date.getDate();
}


// فاصل بين رسائل الأيام: "Today" أو "Yesterday" أو "Dec 3".
export function formatDayLabel(isoDate: string): string {
  const date = new Date(isoDate);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return MONTHS[date.getMonth()] + ' ' + date.getDate();
}

// بتحوّل 18420 لـ "18.4K"
export function formatCount(value: number): string {
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + 'K';
  }
  return String(value);
}

// بتحوّل 18420 لـ "18.4K subscribers"، و 1 لـ "1 subscriber"
export function formatSubscribers(count: number): string {
  if (count === 1) return '1 subscriber';
  return formatCount(count) + ' subscribers';
}

// بتحوّل "Lina Haddad" لـ "LH"
export function getInitials(name: string): string {
  const words = name.split(' ');
  let initials = words[0][0];
  if (words.length > 1) initials += words[1][0];
  return initials.toUpperCase();
}
