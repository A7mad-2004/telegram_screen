import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppLogo } from '@/components/auth/app-logo';
import { AppText } from '@/components/ui/app-text';
import { PrimaryButton } from '@/components/ui/primary-button';
import { Screen } from '@/components/ui/screen';
import { APP_NAME } from '@/constants/colors';

//   شاشة الترحيب
export default function WelcomeScreen() {
  return (
    <Screen noHeader>
      <View style={styles.center}>
        <AppLogo />
        <AppText variant="hero" style={styles.title}>
          {APP_NAME}
        </AppText>
        <AppText secondary style={styles.intro}>
          Chat with friends, groups and channels.{'\n'}
          Simple, light and always in sync.
        </AppText>
      </View>

      <View style={styles.footer}>
        <PrimaryButton title="Start Messaging" onPress={() => router.push('/phone')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: { marginTop: 32, marginBottom: 12 },
  intro: { textAlign: 'center', lineHeight: 24 },
  footer: { padding: 24 },
});
