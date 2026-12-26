import { AndroidSymbol } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';

type Props = {
  icon: AndroidSymbol;
  title: string;
  onPress?: () => void; // اختياري: بعض صفوف الإعدادات للعرض بس
};

// صف فيه أيقونة وعنوان، مثل "New Group" أو "Settings".
export function ActionRow({ icon, title, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Icon name={icon} color={COLORS.textSecondary} />
      <AppText>{title}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
});
