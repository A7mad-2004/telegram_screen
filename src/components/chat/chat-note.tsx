import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';

// ملاحظة صغيرة بنص المحادثة: تاريخ مثل "Today"
// أو ملاحظة مثل "أنشأت المجموعة".
export function ChatNote({ text }: { text: string }) {
  return (
    <View style={styles.pill}>
      <AppText variant="caption" color="#FFFFFF" bold>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginVertical: 8,
  },
});
