import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';
import { User } from '@/types';

type Props = {
  user: User;
  onPress?: () => void;
  selected?: boolean; // إذا انبعت، بتطلع دائرة اختيار على اليمين (بشاشة الجروب الجديد)
  label?: string; // نص صغير على اليمين، مثلاً "admin"
};

// شخص واحد بالقائمة: الصورة، الاسم والحالة (كلمة "online" بتطلع زرقا).
export function ContactRow({ user, onPress, selected, label }: Props) {
  const isOnline = user.status === 'online';

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Avatar name={user.name} color={user.avatarColor} size={46} />

      <View style={{ flex: 1 }}>
        <AppText bold>{user.name}</AppText>
        <AppText variant="caption" color={isOnline ? COLORS.primary : COLORS.textSecondary}>
          {user.status}
        </AppText>
      </View>

      {label && (
        <AppText variant="caption" color={COLORS.primary}>
          {label}
        </AppText>
      )}

      {selected !== undefined && (
        <Icon
          name={selected ? 'check_circle' : 'radio_button_unchecked'}
          color={selected ? COLORS.primary : COLORS.textSecondary}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});
