import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/text';
import { useApp } from '@/store/app-store';
import { colors, focusRing, space } from '@/theme';

export function Header({
  title,
  back = true,
  right,
}: {
  title?: string;
  back?: boolean;
  right?: React.ReactNode;
}) {
  const router = useRouter();
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.header}>
      {back ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kembali"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={({ pressed }) => [
            styles.back,
            focused && focusRing,
            pressed && { opacity: 0.6 },
            { cursor: 'pointer' },
          ]}>
          <Ionicons name="chevron-back" size={21} color={colors.ink} />
        </Pressable>
      ) : (
        <View style={styles.back} />
      )}
      <AppText variant="subtitle" numberOfLines={1} style={styles.title}>
        {title ?? ''}
      </AppText>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

export function CartButton() {
  const router = useRouter();
  const { cartCount } = useApp();
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Keranjang, ${cartCount} barang`}
      onPress={() => router.push('/cart')}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.cart,
        focused && focusRing,
        pressed && { opacity: 0.6 },
        { cursor: 'pointer' },
      ]}>
      <Ionicons name="cart-outline" size={21} color={colors.ink} />
      {cartCount > 0 ? (
        <View style={styles.badge}>
          <AppText variant="caption" tone="inverse" style={styles.badgeText}>
            {cartCount > 9 ? '9+' : cartCount}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: 6,
    minHeight: 48,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
  },
  right: {
    minWidth: 40,
    alignItems: 'flex-end',
  },
  cart: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '700',
  },
});