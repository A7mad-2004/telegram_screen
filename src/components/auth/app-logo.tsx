import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';

// شعار التطبيق: أيقونة محادثة جوا دائرة.
export function AppLogo({ size = 120 }: { size?: number }) {

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: COLORS.primary },
      ]}>
      <Icon name="forum" size={size * 0.5} color="#FFFFFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
});
