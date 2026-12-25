import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/text';
import { colors, focusRing, fonts, radius, space } from '@/theme';

type FieldProps = TextInputProps & {
  label: string;
  error?: string;
  secure?: boolean;
  multiline?: boolean;
};

export function Field({ label, error, secure = false, multiline = false, style, ...rest }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <View style={styles.wrapper}>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      <View
        style={[
          styles.inputRow,
          multiline && styles.inputRowMultiline,
          focused && styles.inputFocused,
          focused && focusRing,
          Boolean(error) && styles.inputError,
        ]}>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={colors.faint}
          secureTextEntry={secure && !revealed}
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, multiline && styles.inputMultiline, style]}
          {...rest}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={revealed ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            onPress={() => setRevealed((value) => !value)}
            style={{ cursor: 'pointer', paddingHorizontal: space.sm, paddingVertical: 6 }}>
            <AppText variant="label" tone="accent">
              {revealed ? 'Sembunyi' : 'Lihat'}
            </AppText>
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" tone="danger" accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    marginLeft: 2,
    color: colors.ink,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md + 2,
    backgroundColor: colors.field,
    paddingHorizontal: space.md,
  },
  inputRowMultiline: {
    alignItems: 'flex-start',
    minHeight: 108,
    paddingVertical: space.md,
  },
  inputFocused: {
    borderColor: colors.red,
    backgroundColor: colors.white,
  },
  inputError: {
    borderColor: colors.redDark,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14.5,
    color: colors.ink,
    paddingVertical: space.sm,
  },
  inputMultiline: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  error: {
    marginLeft: 2,
    color: colors.redDark,
  },
});