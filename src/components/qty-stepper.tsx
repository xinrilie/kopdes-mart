import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/text';
import { colors, focusRing, radius } from '@/theme';

export function QtyStepper({
  value,
  onChange,
  max = 99,
  min = 1,
}: {
  value: number;
  onChange: (next: number) => void;
  max?: number;
  min?: number;
}) {
  return (
    <View style={styles.row}>
      <StepButton
        label="Kurangi jumlah"
        icon="remove"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <AppText variant="strong" style={styles.value} accessibilityLabel={`Jumlah ${value}`}>
        {value}
      </AppText>
      <StepButton
        label="Tambah jumlah"
        icon="add"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

function StepButton({
  label,
  icon,
  disabled,
  onPress,
}: {
  label: string;
  icon: 'add' | 'remove';
  disabled: boolean;
  onPress: () => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.button,
        focused && focusRing,
        pressed && !disabled && { opacity: 0.6 },
        disabled && styles.disabled,
        { cursor: (disabled ? 'not-allowed' : 'pointer') as 'pointer' },
      ]}>
      <Ionicons name={icon} size={17} color={disabled ? colors.faint : colors.red} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  button: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    backgroundColor: colors.field,
  },
  value: {
    minWidth: 36,
    textAlign: 'center',
    fontSize: 15,
  },
});