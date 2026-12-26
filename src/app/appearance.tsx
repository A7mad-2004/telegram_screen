import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Header } from '@/components/ui/header';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { COLORS } from '@/constants/colors';

// الألوان اللي بيقدر المستخدم يختار منها
const ACCENT_COLORS = ['#3B8FE0', '#3AAE6A', '#8A67D6', '#EB8A2F', '#DD5A82', '#2BA3A3'];

//   مظهر المحادثات
// أي اختيار بيغيّر المعاينة بهالشاشة على طول.
export default function AppearanceScreen() {
  const [mode, setMode] = useState('light'); // 'light' فاتح أو 'dark' داكن
  const [accent, setAccent] = useState(ACCENT_COLORS[0]);
  const [textSize, setTextSize] = useState(16);

  // ألوان المعاينة بتتغيّر حسب الفاتح أو الداكن
  const isDark = mode === 'dark';
  const previewBackground = isDark ? '#0F1720' : COLORS.chatBackground;
  const incomingColor = isDark ? '#1C2836' : COLORS.bubbleIn;
  const outgoingColor = isDark ? '#2A4E73' : COLORS.bubbleOut;
  const textColor = isDark ? '#FFFFFF' : COLORS.text;

  return (
    <Screen>
      <Header title="Chat Appearance" />

      <ScrollView>
        {/* معاينة المحادثة */}
        <View style={[styles.preview, { backgroundColor: previewBackground }]}>
          <View style={[styles.previewBar, { backgroundColor: accent }]}>
            <AppText bold color="#FFFFFF">
              Lina Haddad
            </AppText>
          </View>
          <View style={[styles.bubble, styles.left, { backgroundColor: incomingColor }]}>
            <AppText color={textColor} style={{ fontSize: textSize }}>
              صباح الخير! كيف الشكل الجديد؟ 🎨
            </AppText>
          </View>
          <View style={[styles.bubble, styles.right, { backgroundColor: outgoingColor }]}>
            <AppText color={textColor} style={{ fontSize: textSize }}>
              بجنن، الألوان حلوة كتير!
            </AppText>
          </View>
        </View>

        {/* فاتح أو داكن */}
        <SectionTitle title="Theme" />
        <View style={styles.row}>
          {['light', 'dark'].map((option) => (
            <Pressable
              key={option}
              onPress={() => setMode(option)}
              style={[styles.option, mode === option && { borderColor: accent }]}>
              <AppText bold={mode === option}>{option === 'light' ? 'Light' : 'Dark'}</AppText>
            </Pressable>
          ))}
        </View>

        {/* ألوان الواجهة */}
        <SectionTitle title="Color" />
        <View style={styles.row}>
          {ACCENT_COLORS.map((color) => (
            <Pressable
              key={color}
              onPress={() => setAccent(color)}
              style={[styles.colorCircle, { backgroundColor: color }, accent === color && styles.selectedCircle]}
            />
          ))}
        </View>

        {/* حجم الخط بزرين - و + */}
        <SectionTitle title="Text Size" />
        <View style={styles.row}>
          <IconButton icon="remove" color={COLORS.text} onPress={() => textSize > 12 && setTextSize(textSize - 1)} />
          <AppText bold style={styles.sizeText}>
            {textSize}
          </AppText>
          <IconButton icon="add" color={COLORS.text} onPress={() => textSize < 22 && setTextSize(textSize + 1)} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: { margin: 16, borderRadius: 12, overflow: 'hidden', paddingBottom: 12, gap: 8 },
  previewBar: { padding: 12 },
  bubble: { maxWidth: '75%', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, marginHorizontal: 10 },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.separator,
  },
  colorCircle: { width: 40, height: 40, borderRadius: 20 },
  selectedCircle: { borderWidth: 4, borderColor: COLORS.text },
  sizeText: { width: 40, textAlign: 'center' },
});
