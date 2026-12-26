import { StyleSheet, Text, type TextProps } from 'react-native';

import { COLORS } from '@/constants/colors';

type Props = TextProps & {
  variant?: 'body' | 'caption' | 'title' | 'large' | 'hero';
  secondary?: boolean; // نص رمادي
  color?: string; // أي لون بدنا إياه
  bold?: boolean;
};

// نص بلون التطبيق وأحجامه الأساسية.
export function AppText({ variant = 'body', secondary, color, bold, style, ...rest }: Props) {

  let textColor = COLORS.text;
  if (secondary) textColor = COLORS.textSecondary;
  if (color) textColor = color;

  return (
    <Text style={[styles[variant], { color: textColor }, bold && styles.bold, style]} {...rest} />
  );
}

const styles = StyleSheet.create({
  body: { fontSize: 16 },
  caption: { fontSize: 13 },
  title: { fontSize: 18, fontWeight: '500' },
  large: { fontSize: 22, fontWeight: '500' },
  hero: { fontSize: 26, fontWeight: '600' },
  bold: { fontWeight: '600' },
});
