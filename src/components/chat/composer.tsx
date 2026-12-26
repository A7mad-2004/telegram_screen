import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { COLORS } from '@/constants/colors';

type Props = {
  onSend: (text: string) => void;
};

// الصندوق اللي تحت بالمحادثة، بنكتب فيه الرسالة.
export function Composer({ onSend }: Props) {
  const [text, setText] = useState('');

  function send() {
    if (text.trim() === '') return; // ما نبعت رسالة فاضية
    onSend(text.trim());
    setText(''); // نفضّي الصندوق بعد الإرسال
  }

  return (
    <View style={styles.bar}>
      <View style={styles.sideIcon}>
        <Icon name="mood" color={COLORS.textSecondary} />
      </View>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message"
        placeholderTextColor={COLORS.textSecondary}
        multiline
        style={styles.input}
      />

      {/* زر الإرسال بيطلع بس لما يكون في نص مكتوب */}
      {text.trim() === '' ? (
        <View style={styles.sideIcon}>
          <Icon name="mic" color={COLORS.textSecondary} />
        </View>
      ) : (
        <IconButton icon="send" color={COLORS.primary} onPress={send} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 4,
    minHeight: 52,
  },
  sideIcon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    maxHeight: 120,
    paddingVertical: 8,
  },
});
