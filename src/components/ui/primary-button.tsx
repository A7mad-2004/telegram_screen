import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { COLORS } from '@/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

// زر كبير بعرض الشاشة، مثل "Start Messaging".
export function PrimaryButton({ title, onPress, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, { backgroundColor: COLORS.primary, opacity: disabled ? 0.5 : 1 }]}>
      <AppText color="#FFFFFF" bold>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
