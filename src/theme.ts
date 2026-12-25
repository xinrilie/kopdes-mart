import { Platform } from 'react-native';

export const colors = {
  red: '#C8102E',
  redDark: '#A30D24',
  redSoft: '#FCE9EB',
  navy: '#163A66',
  navySoft: '#E8EEF6',
  white: '#FFFFFF',
  papanWhite: '#FFFDF8',
  ink: '#1C1B17',
  muted: '#6E6759',
  faint: '#9A9284',
  line: '#E5DFD2',
  bg: '#F6F2E9',
  field: '#F1EDE4',
  green: '#1F7A4D',
  greenSoft: '#E3F2E9',
  amber: '#A96A0C',
  amberSoft: '#FDF1DC',
  gold: '#F2B544',
  soft: '#F2EFE8',
  // aliases used by shared components
  page: '#F6F2E9',
  surface: '#FFFFFF',
  accent: '#C8102E',
  accentSoft: '#FCE9EB',
  success: '#1F7A4D',
  successSoft: '#E3F2E9',
  danger: '#A30D24',
  dangerSoft: '#FCE9EB',
  inverse: '#FFFFFF',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 12,
  lg: 16,
  sheet: 22,
  pill: 999,
} as const;

const web = Platform.OS === 'web';

// Papan & judul memakai Bahnschrift, teks UI memakai Segoe UI (font sistem Windows).
// Di HP, jatuh ke font sistem setara: sans-serif-condensed / sans-serif (Android) dan Helvetica Neue (iOS).
export const fonts = {
  display: web ? 'Bahnschrift' : Platform.OS === 'android' ? 'sans-serif-condensed' : 'Helvetica Neue',
  body: web ? "'Segoe UI', system-ui, sans-serif" : Platform.OS === 'android' ? 'sans-serif' : 'Helvetica Neue',
} as const;

export const layout = {
  maxWidth: 480,
  gutter: 24,
  tabBarSpace: 96,
} as const;

export const focusRing = {
  boxShadow: '0 0 0 3px rgba(200, 16, 46, 0.22)',
} as const;