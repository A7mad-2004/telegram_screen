import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { COLORS } from '@/constants/colors';

type Props = {
  value: string; // مثلاً "+970 59 111 2233"
  label: string; // مثلاً "Mobile"
};

// معلومة وتحتها عنوان صغير رمادي.
export function InfoRow({ value, label }: Props) {
  return (
    <View style={styles.row}>
      <AppText>{value}</AppText>
      <AppText variant="caption" secondary>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.separator,
  },
});
