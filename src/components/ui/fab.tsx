import { AndroidSymbol } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';

type Props = {
  icon: AndroidSymbol;
  onPress: () => void;
  disabled?: boolean;
};

// زر دائري عائم بالزاوية تحت يمين (ستايل أندرويد).
export function Fab({ icon, onPress, disabled }: Props) {

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.fab, { backgroundColor: COLORS.primary, opacity: disabled ? 0.5 : 1 }]}>
      <Icon name={icon} color="#FFFFFF" size={26} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
