import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { IconButton } from '@/components/ui/icon-button';
import { COLORS } from '@/constants/colors';

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean; // إظهار سهم الرجوع (بشكل افتراضي true)
  left?: ReactNode; // إشي بدل سهم الرجوع، مثلاً أيقونة القائمة
  avatar?: ReactNode; // صورة صغيرة قبل العنوان (بشاشات المحادثة)
  right?: ReactNode; // أيقونات على اليمين
  onTitlePress?: () => void; // مثلاً فتح البروفايل من المحادثة
};

// الشريط الملوّن فوق الشاشة.
export function Header({ title, subtitle, showBack = true, left, avatar, right, onTitlePress }: Props) {
  const insets = useSafeAreaInsets(); // مسافة لشريط الساعة والبطارية

  let leftPart = left;
  if (!left && showBack) {
    leftPart = <IconButton icon="arrow_back" color="#FFFFFF" onPress={() => router.back()} />;
  }

  return (
    <View style={[styles.header, { backgroundColor: COLORS.primary, paddingTop: insets.top }]}>
      <View style={styles.bar}>
        {leftPart}

        <Pressable style={styles.titleArea} onPress={onTitlePress}>
          {avatar}
          <View style={styles.titles}>
            <AppText variant="title" color="#FFFFFF" numberOfLines={1}>
              {title}
            </AppText>
            {subtitle && (
              <AppText variant="caption" color="#FFFFFFCC" numberOfLines={1}>
                {subtitle}
              </AppText>
            )}
          </View>
        </Pressable>

        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { elevation: 4 },
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  titleArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  titles: { flex: 1 },
});
