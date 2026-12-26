import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ContactRow } from '@/components/contacts/contact-row';
import { Fab } from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

//   جروب جديد، الخطوة 2: اسم الجروب
export default function GroupDetailsScreen() {
  const { members } = useLocalSearchParams<{ members: string }>(); // بيوصل كنص واحد: "u1,u3,u5"
  const { getUser, createGroup } = useAppStore();
  const [name, setName] = useState('');

  const memberIds = members.split(','); // نرجّعه لقائمة: ['u1', 'u3', 'u5']

  function create() {
    const groupId = createGroup(name.trim(), memberIds);
    router.dismissAll(); // نسكّر شاشات الجروب الجديد (نرجع لقائمة المحادثات)
    router.push({ pathname: '/group/[id]', params: { id: groupId } }); // نفتح الجروب الجديد (الشاشة 12)
  }

  return (
    <Screen>
      <Header title="New Group" />

      <ScrollView keyboardShouldPersistTaps="handled">
        {/* مكان الصورة + اسم الجروب */}
        <View style={styles.nameRow}>
          <View style={styles.photo}>
            <Icon name="add_a_photo" color="#FFFFFF" />
          </View>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Group name"
            placeholderTextColor={COLORS.textSecondary}
            autoFocus
            style={styles.nameInput}
          />
        </View>

        {/* ملخص الأعضاء اللي انختاروا */}
        <SectionTitle title={memberIds.length + ' members'} />
        {memberIds.map((memberId) => (
          <ContactRow key={memberId} user={getUser(memberId)} />
        ))}
      </ScrollView>

      {/* زر الإنشاء بيشتغل بس لما يكون في اسم للجروب */}
      <Fab icon="check" onPress={create} disabled={name.trim() === ''} />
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
  nameInput: {
    flex: 1,
    fontSize: 18,
    color: COLORS.text,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    paddingVertical: 8,
  },
});
