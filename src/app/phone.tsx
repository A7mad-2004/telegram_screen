import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'; // نسخة بتشتغل صح مع الكيبورد على أندرويد

import { CountryPickerModal } from '@/components/auth/country-picker-modal';
import { AppText } from '@/components/ui/app-text';
import { Fab } from '@/components/ui/fab';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { useAppStore } from '@/store/app-store';
import { COLORS } from '@/constants/colors';
import { Country } from '@/types';

//   رقم الجوال
export default function PhoneScreen() {
  const store = useAppStore();

  const [country, setCountry] = useState(store.country);
  const [number, setNumber] = useState(store.phoneNumber);
  const [showPicker, setShowPicker] = useState(false);

  // الزر بيشتغل بس لما يكون الرقم 7 أرقام أو أكثر
  const canContinue = number.length >= 7;

  function selectCountry(selected: Country) {
    setCountry(selected); // مفتاح الدولة بيتغيّر مع الدولة
    setShowPicker(false);
  }

  function goNext() {
    // نحفظ الرقم بالـ store عشان الشاشة 3 تعرضه
    store.setCountry(country);
    store.setPhoneNumber(number);
    router.push('/verify');
  }

  return (
    <Screen noHeader>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <IconButton icon="arrow_back" color={COLORS.text} onPress={() => router.back()} />

        <View style={styles.content}>
          <AppText variant="large" style={styles.center}>
            Your phone number
          </AppText>
          <AppText secondary style={styles.center}>
            Please confirm your country code and enter your phone number.
          </AppText>

          {/* اختيار الدولة */}
          <Pressable
            onPress={() => setShowPicker(true)}
            style={[styles.field, styles.row, { borderColor: COLORS.separator }]}>
            <AppText style={styles.flag}>{country.flag}</AppText>
            <AppText style={{ flex: 1 }}>{country.name}</AppText>
            <Icon name="expand_more" color={COLORS.textSecondary} />
          </Pressable>

          {/* مفتاح الدولة + رقم الجوال */}
          <View style={styles.row}>
            <View style={[styles.field, styles.dialCodeBox, { borderColor: COLORS.separator }]}>
              <AppText>{country.dialCode}</AppText>
            </View>
            <TextInput
              value={number}
              onChangeText={(text) => setNumber(text.replace(/[^0-9]/g, ''))}
              placeholder="Phone number"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="phone-pad"
              maxLength={12}
              autoFocus
              style={[styles.field, { flex: 1, borderColor: COLORS.primary, color: COLORS.text }]}
            />
          </View>
        </View>

        <Fab icon="arrow_forward" onPress={goNext} disabled={!canContinue} />
      </KeyboardAvoidingView>

      <CountryPickerModal
        visible={showPicker}
        selectedCode={country.code}
        onSelect={selectCountry}
        onClose={() => setShowPicker(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16 },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  field: {
    height: 52,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    justifyContent: 'center',
  },
  flag: { fontSize: 22 },
  dialCodeBox: { width: 80, alignItems: 'center' },
});
