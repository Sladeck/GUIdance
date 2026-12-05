import { StyleSheet, Text, type TextProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'caption';
  themeColor?: ThemeColor;
};

// Keeps the plant cards from breaking when people turn on huge text.
export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      allowFontScaling={false}
      style={[{ color: theme[themeColor ?? 'text'] }, styles[type], style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24, fontWeight: 500 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: 700 },
  small: { fontSize: 14, lineHeight: 20, fontWeight: 500 },
  caption: { fontSize: 11, lineHeight: 14, fontWeight: 500 },
});
