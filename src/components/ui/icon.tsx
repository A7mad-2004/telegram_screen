import { AndroidSymbol, SymbolView } from 'expo-symbols';

type Props = {
  name: AndroidSymbol; // اسم الأيقونة من Material Symbols، مثلاً "search" و "arrow_back"
  color: string;
  size?: number;
};

// مكوّن أيقونة واحد لكل التطبيق.
// expo-symbols موجودة أصلاً بالمشروع، فما احتجنا نثبت مكتبة جديدة.
export function Icon({ name, color, size = 24 }: Props) {
  return <SymbolView name={{ android: name, web: name }} tintColor={color} size={size} />;
}
