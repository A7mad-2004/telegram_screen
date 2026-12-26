import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { getInitials } from '@/utils/format';

type Props = {
  name: string;
  color: string;
  size?: number;
};

// صورة دائرية فيها أول حرفين من الاسم، مثلاً "LH" لـ Lina Haddad.
// (بنستخدم حروف بدل صور حقيقية.)
export function Avatar({ name, color, size = 54 }: Props) {
  return (
    <View
      style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}>
      <AppText color="#FFFFFF" bold style={{ fontSize: size * 0.38 }}>
        {getInitials(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
});
