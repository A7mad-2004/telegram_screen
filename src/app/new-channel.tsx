import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'; // نسخة بتشتغل صح مع الكيبورد على أندرويد

import { AppText } from '@/components/ui/app-text';
import { Header } from '@/components/ui/header';
import { Icon } from '@/components/ui/icon';
import { PrimaryButton } from '@/components/ui/primary-button';
import { Screen } from '@/components/ui/screen';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

//  قناة جديدة
export default function NewChannelScreen() {
  const { createChannel } = useAppStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  function create() {
    const channelId = createChannel(name.trim(), description.trim());
    router.dismissAll(); // نسكّر شاشات القناة الجديدة (نرجع لقائمة المحادثات)
    router.push({ pathname: '/channel/[id]', params: { id: channelId } }); // نفتح القناة (الشاشة 16)
  }

  return (
    <Screen>
      <Header title="New Channel" />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView keyboardShouldPersistTaps="handled">
          {/* مكان الصورة + اسم القناة */}
          <View style={styles.nameRow}>
            <View style={styles.photo}>
              <Icon name="add_a_photo" color="#FFFFFF" />
            </View>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Channel name"
              placeholderTextColor={COLORS.textSecondary}
              autoFocus
              style={styles.input}
            />
          </View>

          {/* الوصف (اختياري) */}
          <View style={styles.descriptionBox}>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Description"
              placeholderTextColor={COLORS.textSecondary}
              multiline
              style={styles.input}
            />
            <AppText variant="caption" secondary style={styles.hint}>
              You can provide an optional description for your channel.
            </AppText>
          </View>
        </ScrollView>

        {/* زر إنشاء القناة بيشتغل بس لما يكون في اسم */}
        <View style={styles.footer}>
          <PrimaryButton title="Create Channel" onPress={create} disabled={name.trim() === ''} />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: COLORS.text,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    paddingVertical: 8,
  },
  descriptionBox: { paddingHorizontal: 16 },
  hint: { marginTop: 8 },
  footer: { padding: 16 },
});
