import { router } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/ui/icon-button';
import { COLORS } from '@/constants/colors';

type Props = {
  value: string;
  onChange: (text: string) => void;
};

// شريط علوي فيه سهم رجوع وخانة بحث بدل العنوان.
export function SearchHeader({ value, onChange }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <IconButton icon="arrow_back" color="#FFFFFF" onPress={() => router.back()} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Search"
          placeholderTextColor="#FFFFFFAA"
          autoFocus
          style={styles.input}
        />
        {/* زر X بيمسح البحث */}
        {value.length > 0 && <IconButton icon="close" color="#FFFFFF" onPress={() => onChange('')} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: COLORS.primary, elevation: 4 },
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#FFFFFF',
    paddingHorizontal: 12,
  },
});
