import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { COLORS } from '@/constants/colors';

// عنوان صغير فوق مجموعة صفوف، مثل "Chats" أو "Messages".
export function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.box}>
      <AppText variant="caption" color={COLORS.primary} bold>
        {title}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});
