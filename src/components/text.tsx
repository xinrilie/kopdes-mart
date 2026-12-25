import { StyleSheet, Text, type TextProps } from 'react-native';

import { formatRupiah } from '@/lib/format';
import { colors, fonts } from '@/theme';

type Variant = 'display' | 'title' | 'subtitle' | 'body' | 'label' | 'caption' | 'strong';
type Tone = 'ink' | 'muted' | 'accent' | 'inverse' | 'success' | 'danger' | 'navy' | 'amber';

export function AppText({
  variant = 'body',
  tone = 'ink',
  style,
  accessibilityRole,
  ...rest
}: TextProps & { variant?: Variant; tone?: Tone }) {
  const role =
    accessibilityRole ?? (variant === 'display' || variant === 'title' ? 'header' : undefined);
  return (
    <Text
      accessibilityRole={role}
      style={[styles[variant], { color: colors[tone] }, style]}
      {...rest}
    />
  );
}

type PriceProps = {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  tone?: Tone;
};

export function Price({ value, size = 'md', tone = 'ink' }: PriceProps) {
  const fontSize = size === 'lg' ? 26 : size === 'sm' ? 16 : 19;
  return (
    <Text
      style={{
        fontFamily: fonts.display,
        fontSize,
        lineHeight: fontSize * 1.22,
        fontWeight: '700',
        color: colors[tone],
        fontVariant: ['tabular-nums'],
      }}>
      {formatRupiah(value)}
    </Text>
  );
}

const styles = StyleSheet.create({
  display: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  subtitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '600',
  },
  caption: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 16,
  },
  strong: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
  },
});