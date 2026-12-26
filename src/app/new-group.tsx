import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';

import { ContactRow } from '@/components/contacts/contact-row';
import { Fab } from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';
import { User } from '@/types';

//   اختيار الأعضاء
export default function NewGroupScreen() {
  const { users } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // جهات الاتصال مرتبة أبجدياً، ومفلترة حسب نص البحث
  const sorted = [...users].sort((a: User, b: User) => a.name.localeCompare(b.name));
  const filtered = sorted.filter((user: User) => user.name.toLowerCase().includes(search.toLowerCase()));

  // نختار الشخص أو نلغي اختياره
  function toggle(userId: string) {
    if (selectedIds.includes(userId)) {
      setSelectedIds(selectedIds.filter((id) => id !== userId)); // نشيله
    } else {
      setSelectedIds([...selectedIds, userId]); // نضيفه
    }
  }

  // نروح للخطوة 2 ونبعت الأعضاء المختارين كنص واحد: "u1,u3,u5"
  function goNext() {
    router.push({ pathname: '/group-details', params: { members: selectedIds.join(',') } });
  }

  return (
    <Screen>
      <Header title="New Group" subtitle={selectedIds.length + ' of ' + users.length + ' selected'} />

      {/* خانة البحث */}
      <View style={styles.searchBox}>
        <Icon name="search" color={COLORS.textSecondary} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search contacts"
          placeholderTextColor={COLORS.textSecondary}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(user) => user.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ContactRow user={item} selected={selectedIds.includes(item.id)} onPress={() => toggle(item.id)} />
        )}
      />

      {/* زر التالي بيشتغل بس لما نختار شخص واحد على الأقل */}
      <Fab icon="arrow_forward" onPress={goNext} disabled={selectedIds.length === 0} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.separator,
  },
  searchInput: { flex: 1, fontSize: 16, color: COLORS.text, paddingVertical: 12 },
});
