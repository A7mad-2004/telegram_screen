import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { DEMO_CODE } from '@/data/countries';
import { useAppStore } from '@/store/app-store';
import { COLORS } from '@/constants/colors';

//   كود التحقق (الكود التجريبي 12345)
export default function VerifyScreen() {
  const { country, phoneNumber } = useAppStore();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  function onCodeChange(text: string) {
    const newCode = text.replace(/[^0-9]/g, ''); // أرقام بس
    setCode(newCode);
    setError(false);

    // نفحص الكود لما تنكتب الأرقام الخمسة
    if (newCode.length === DEMO_CODE.length) {
      if (newCode === DEMO_CODE) {
        router.dismissAll(); // نشيل شاشات تسجيل الدخول من السجل
        router.replace('/chats');
      } else {
        setError(true);
      }
    }
  }

  return (
    <Screen noHeader>
      <IconButton icon="arrow_back" color={COLORS.text} onPress={() => router.back()} />

      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: COLORS.primary }]}>
          <Icon name="sms" size={36} color="#FFFFFF" />
        </View>

        <AppText variant="large">Enter code</AppText>
        <AppText secondary style={styles.center}>
          We sent an SMS with an activation code to{'\n'}
          <AppText bold>{country.dialCode} {phoneNumber}</AppText>
        </AppText>

        {/* نرجع للشاشة 2 عشان نعدّل الرقم */}
        <Pressable onPress={() => router.back()}>
          <AppText color={COLORS.primary} bold>
            Wrong number?
          </AppText>
        </Pressable>

        {/* الإطار بيصير أحمر لما الكود غلط */}
        <TextInput
          value={code}
          onChangeText={onCodeChange}
          placeholder="Code"
          placeholderTextColor={COLORS.textSecondary}
          keyboardType="number-pad"
          maxLength={DEMO_CODE.length}
          autoFocus
          style={[styles.codeInput, { borderColor: error ? COLORS.danger : COLORS.primary }]}
        />

        {error ? (
          <AppText color={COLORS.danger}>Invalid code. Please try again.</AppText>
        ) : (
          <AppText variant="caption" secondary>
            Demo code: {DEMO_CODE}
          </AppText>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', padding: 24, gap: 16 },
  center: { textAlign: 'center', lineHeight: 22 },
  codeInput: {
    width: 200,
    height: 52,
    borderWidth: 1.5,
    borderRadius: 10,
    fontSize: 22,
    textAlign: 'center',
    color: COLORS.text,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
