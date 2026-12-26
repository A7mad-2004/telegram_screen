import { Message } from '@/types';
import { formatDayLabel } from '@/utils/format';

// عنصر واحد بقائمة الرسائل: يا فاصل تاريخ، يا رسالة.
export type ChatItem = {
  id: string;
  dateLabel?: string;
  message?: Message;
};

// بتحط فاصل تاريخ (مثل Today و Yesterday) قبل أول رسالة بكل يوم.
export function buildChatItems(messages: Message[]): ChatItem[] {
  const items: ChatItem[] = [];
  let lastLabel = '';

  for (const message of messages) {
    const label = formatDayLabel(message.createdAt);
    if (label !== lastLabel) {
      items.push({ id: 'date-' + message.id, dateLabel: label });
      lastLabel = label;
    }
    items.push({ id: message.id, message: message });
  }

  return items;
}
