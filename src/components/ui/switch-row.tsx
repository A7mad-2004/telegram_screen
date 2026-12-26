import { AndroidSymbol } from 'expo-symbols';
import { StyleSheet, Switch, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { COLORS } from '@/constants/colors';

type Props = {
  icon: AndroidSymbol;
  title: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

// صف فيه مفتاح تشغيل وإطفاء، مثل "Notifications".
export function SwitchRow({ icon, title, value, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Icon name={icon} color={COLORS.textSecondary} />
      <AppText style={{ flex: 1 }}>{title}</AppText>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: COLORS.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
});
