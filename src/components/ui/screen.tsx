import { StatusBar } from 'expo-status-bar';
import { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';

type Props = {
  children: ReactNode;
  noHeader?: boolean; // شاشات الدخول ما فيها شريط علوي
};

// أساس كل شاشة: لون الخلفية + مسافة لشريط الساعة والبطارية.
export function Screen({ children, noHeader }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: noHeader ? insets.top : 0,
        paddingBottom: insets.bottom,
      }}>
      {/* أيقونات غامقة بشاشات الدخول البيضا، وبيضا تحت الشريط الأزرق */}
      <StatusBar style={noHeader ? 'dark' : 'light'} />
      {children}
    </View>
  );
}
