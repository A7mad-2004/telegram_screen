import { Stack } from 'expo-router';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { AppProvider } from '@/store/app-store';

// أساس التطبيق: البيانات المشتركة + Stack واحد للتنقل بين كل الشاشات.
// كل شاشة بترسم الشريط العلوي تبعها (components/ui/header.tsx)،
// عشان هيك خبّينا الشريط الجاهز.
// KeyboardProvider لازم يكون حوالين التطبيق عشان مكان الكتابة يطلع فوق الكيبورد.
export default function RootLayout() {
  return (
    <KeyboardProvider>
      <AppProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          {/* شاشات تسجيل الدخول */}
          <Stack.Screen name="index" />
          <Stack.Screen name="phone" />
          <Stack.Screen name="verify" />
          {/* بعد تسجيل الدخول المستخدم ما بيقدر يرجع لشاشات الدخول */}
          <Stack.Screen name="chats" options={{ gestureEnabled: false, animation: 'fade' }} />
        </Stack>
      </AppProvider>
    </KeyboardProvider>
  );
}
