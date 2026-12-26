import { AndroidSymbol } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/ui/icon';

type Props = {
  icon: AndroidSymbol;
  color: string;
  onPress?: () => void;
};

// أيقونة دائرية بتنضغط (بالشريط العلوي وبصندوق الرسالة).
export function IconButton({ icon, color, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Icon name={icon} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
