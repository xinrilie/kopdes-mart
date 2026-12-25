import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from '@/components/text';
import { colors, focusRing, fonts, radius, space } from '@/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}: ButtonProps) {
  const [focused, setFocused] = useState(false);
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        focused && focusRing,
        pressed && !inactive && styles.pressed,
        inactive && styles.inactive,
        { cursor: (inactive ? 'not-allowed' : 'pointer') as 'pointer' },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? colors.white : colors.red} />
      ) : (
        <AppText
          variant="strong"
          tone={variant === 'primary' ? 'inverse' : variant === 'danger' ? 'danger' : 'ink'}
          style={styles.label}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

export function TextLink({
  label,
  onPress,
  tone = 'accent',
  style,
}: {
  label: string;
  onPress: () => void;
  tone?: 'accent' | 'muted';
  style?: StyleProp<ViewStyle>;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[linkStyles.base, focused && focusRing, { cursor: 'pointer' }, style]}>
      <AppText
        variant="label"
        tone={tone === 'accent' ? 'accent' : 'muted'}
        style={linkStyles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: 14,
    paddingHorizontal: space.xl,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primary: {
    backgroundColor: colors.red,
  },
  secondary: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: colors.redSoft,
  },
  pressed: {
    opacity: 0.85,
  },
  inactive: {
    backgroundColor: colors.line,
    borderColor: colors.line,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
});

const linkStyles = StyleSheet.create({
  base: {
    minHeight: 36,
    justifyContent: 'center',
    borderRadius: radius.sm,
    paddingHorizontal: 2,
  },
  label: {
    fontFamily: fonts.body,
    fontWeight: '700',
  },
});