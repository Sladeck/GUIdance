import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#9BA1A6',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    border: '#80838D',
    tint: '#34A86A',
    onTint: '#ffffff',
    disabled: '#F0F0F3',
    onDisabled: '#C7C9CF',
    ok: '#30A46C',
    soon: '#FFB224',
    overdue: '#E5484D',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#151718',
    backgroundElement: '#212225',
    border: '#696E77',
    tint: '#3DD68C',
    onTint: '#11181C',
    disabled: '#2E3135',
    onDisabled: '#5F6368',
    ok: '#3DD68C',
    soon: '#FFCA16',
    overdue: '#FF6369',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', rounded: 'ui-rounded' },
  default: { sans: 'normal', rounded: 'normal' },
});

export const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
} as const;
