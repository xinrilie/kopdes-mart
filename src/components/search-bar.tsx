import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fonts, space } from '@/theme';

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Cari beras, minyak, sabun...',
  ...rest
}: TextInputProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.container, focused && styles.focused]}>
      <Ionicons name="search-outline" size={19} color={colors.muted} />
      <TextInput
        accessibilityLabel="Cari produk"
        placeholder={placeholder}
        placeholderTextColor={colors.faint}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.input}
        {...rest}
      />
      {value ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
          onPress={() => onChangeText?.('')}
          style={{ cursor: 'pointer', padding: 4 }}>
          <Ionicons name="close-circle" size={17} color={colors.faint} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 46,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.white,
    paddingHorizontal: space.md,
    gap: space.sm,
  },
  focused: {
    borderColor: colors.red,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.ink,
    paddingVertical: 8,
  },
});