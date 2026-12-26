import { router } from 'expo-router';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionRow } from '@/components/ui/action-row';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { COLORS } from '@/constants/colors';
import { useAppStore } from '@/store/app-store';

type Props = {
  visible: boolean;
  onClose: () => void;
};

// القائمة الجانبية اللي بتطلع من اليسار لما نضغط زر القائمة بشاشة المحادثات.
export function SideMenu({ visible, onClose }: Props) {
  const { me } = useAppStore();
  const insets = useSafeAreaInsets();

  // نسكّر القائمة أول، وبعدين نفتح الشاشة
  function goTo(path: '/new-group' | '/new-channel' | '/contacts' | '/settings') {
    onClose();
    router.push(path);
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.menu}>
          {/* معلومات حسابي فوق */}
          <View style={[styles.top, { paddingTop: insets.top + 16 }]}>
            <Avatar name={me.name} color={me.avatarColor} size={64} />
            <AppText color="#FFFFFF" bold style={styles.name}>
              {me.name}
            </AppText>
            <AppText variant="caption" color="#FFFFFFCC">
              {me.phone}
            </AppText>
          </View>

          <ActionRow icon="group" title="New Group" onPress={() => goTo('/new-group')} />
          <ActionRow icon="campaign" title="New Channel" onPress={() => goTo('/new-channel')} />
          <ActionRow icon="person" title="Contacts" onPress={() => goTo('/contacts')} />
          <ActionRow icon="settings" title="Settings" onPress={() => goTo('/settings')} />
        </View>

        {/* الضغط على المنطقة الغامقة بيسكّر القائمة */}
        <Pressable style={styles.outside} onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.4)' },
  menu: { width: '78%', backgroundColor: COLORS.background },
  outside: { flex: 1 },
  top: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingBottom: 16,
    marginBottom: 8,
  },
  name: { marginTop: 12 },
});
