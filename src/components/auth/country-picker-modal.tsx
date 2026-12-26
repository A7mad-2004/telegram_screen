import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Header } from '@/components/ui/header';
import { IconButton } from '@/components/ui/icon-button';
import { COUNTRIES } from '@/data/countries';
import { COLORS } from '@/constants/colors';
import { Country } from '@/types';

type Props = {
  visible: boolean;
  selectedCode: string;
  onSelect: (country: Country) => void;
  onClose: () => void;
};

// قائمة الدول بكل الشاشة (بتنفتح من شاشة رقم الجوال).
export function CountryPickerModal({ visible, selectedCode, onSelect, onClose }: Props) {

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <Header
          title="Choose a country"
          left={<IconButton icon="close" color="#FFFFFF" onPress={onClose} />}
        />

        <FlatList
          data={COUNTRIES}
          keyExtractor={(item) => item.code}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSelect(item)}
              style={[styles.row, { borderBottomColor: COLORS.separator }]}>
              <AppText style={styles.flag}>{item.flag}</AppText>
              <AppText style={{ flex: 1 }} bold={item.code === selectedCode}>
                {item.name}
              </AppText>
              <AppText secondary>{item.dialCode}</AppText>
            </Pressable>
          )}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  flag: { fontSize: 24 },
});
