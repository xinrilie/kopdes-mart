import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ProductArt } from '@/components/product-art';
import { AppText, Price } from '@/components/text';
import type { Product } from '@/data/products';
import { formatRupiah, promoPercent } from '@/lib/format';
import { useApp } from '@/store/app-store';
import { colors, focusRing } from '@/theme';

export function ProductCard({
  product,
  onQuickAdd,
}: {
  product: Product;
  onQuickAdd?: () => void;
}) {
  const router = useRouter();
  const { cart } = useApp();
  const [focused, setFocused] = useState(false);
  const percent = promoPercent(product.price, product.originalPrice);
  const inCart = cart.find((line) => line.productId === product.id)?.qty ?? 0;
  const stokPenuh = product.stock <= 0 || inCart >= product.stock;

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${product.name}, ${formatRupiah(product.price)}`}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.card,
        focused && focusRing,
        pressed && { opacity: 0.9 },
        { cursor: 'pointer' },
      ]}>
      <View style={styles.artWrap}>
        <ProductArt emoji={product.emoji} emojiSize={42} style={styles.art} />
        <View style={styles.badges}>
          {product.isStaple ? (
            <View style={[styles.badge, styles.badgeStaple]}>
              <AppText style={styles.badgeText}>Pokok</AppText>
            </View>
          ) : null}
          {percent > 0 ? (
            <View style={[styles.badge, styles.badgePromo]}>
              <AppText style={styles.badgeText}>-{percent}%</AppText>
            </View>
          ) : null}
        </View>
      </View>
      <View style={styles.body}>
        <AppText variant="label" numberOfLines={2} style={styles.name}>
          {product.name}
        </AppText>
        {product.originalPrice ? (
          <AppText variant="caption" tone="muted" style={styles.strike}>
            {formatRupiah(product.originalPrice)}
          </AppText>
        ) : (
          <View style={styles.strikeSpacer} />
        )}
        <View style={styles.priceRow}>
          <Price value={product.price} size="sm" />
          {onQuickAdd ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                stokPenuh
                  ? `Stok ${product.name} sudah maksimal di keranjang`
                  : `Tambah ${product.name} ke keranjang`
              }
              accessibilityState={{ disabled: stokPenuh }}
              disabled={stokPenuh}
              hitSlop={6}
              onPress={(event) => {
                event.stopPropagation();
                onQuickAdd();
              }}
              style={({ pressed }) => [
                styles.add,
                stokPenuh && styles.addDisabled,
                pressed && !stokPenuh && { opacity: 0.75 },
                { cursor: stokPenuh ? 'not-allowed' : 'pointer' },
              ]}>
              <Ionicons name="add" size={17} color={colors.white} />
            </Pressable>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.2%',
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  artWrap: {
    position: 'relative',
  },
  art: {
    height: 92,
    margin: 5,
    marginBottom: 0,
    borderRadius: 12,
  },
  badges: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    gap: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeStaple: {
    backgroundColor: colors.navy,
  },
  badgePromo: {
    backgroundColor: colors.red,
  },
  badgeText: {
    color: colors.white,
    fontSize: 9.5,
    lineHeight: 12,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: 10,
    paddingTop: 7,
    paddingBottom: 10,
    gap: 1,
  },
  name: {
    fontSize: 12.5,
    lineHeight: 16,
    minHeight: 32,
  },
  strike: {
    textDecorationLine: 'line-through',
    fontSize: 11,
    lineHeight: 15,
  },
  strikeSpacer: {
    height: 15,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
    marginTop: 1,
  },
  add: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addDisabled: {
    backgroundColor: colors.faint,
  },
});