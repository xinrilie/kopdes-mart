import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { CartButton, Header } from '@/components/header';
import { Divider, Screen } from '@/components/layout';
import { ProductArt } from '@/components/product-art';
import { QtyStepper } from '@/components/qty-stepper';
import { EmptyState } from '@/components/states';
import { AppText, Price } from '@/components/text';
import { findProduct } from '@/data/products';
import { FREE_SHIPPING_MIN, SHIPPING, formatRupiah, promoPercent } from '@/lib/format';
import { useApp } from '@/store/app-store';
import { colors, focusRing, radius, space } from '@/theme';

export default function ProductScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const router = useRouter();
  const { user, cart, addToCart, favorites, toggleFavorite } = useApp();

  const product = findProduct(String(id));
  const [qty, setQty] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);
  const [heartFocused, setHeartFocused] = useState(false);

  if (!product) {
    return (
      <Screen>
        <Header title="Detail Produk" />
        <View style={styles.stateBox}>
          <EmptyState
            title="Produk tidak ditemukan"
            body="Produk ini mungkin sudah tidak dijual."
            actionLabel="Kembali ke beranda"
            onAction={() => router.replace('/')}
          />
        </View>
      </Screen>
    );
  }

  const percent = promoPercent(product.price, product.originalPrice);
  const favorite = favorites.includes(product.id);
  const inCart = cart.find((line) => line.productId === product.id)?.qty ?? 0;
  const remaining = Math.max(0, product.stock - inCart);
  const maxQty = Math.max(1, remaining);

  const toggleFav = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    toggleFavorite(product.id);
  };

  const add = () => {
    if (remaining <= 0) return;
    addToCart(product.id, Math.min(qty, remaining));
    setNotice('Ditambahkan ke keranjang.');
    setQty(1);
  };

  const buyNow = () => {
    if (remaining > 0) addToCart(product.id, Math.min(qty, remaining));
    if (!user) router.push('/login');
    else router.push('/checkout');
  };

  return (
    <Screen>
      <Header title="Detail Produk" right={<CartButton />} />

      <View style={styles.heroWrap}>
        <ProductArt emoji={product.emoji} emojiSize={92} style={styles.hero} />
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
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          onPress={toggleFav}
          onFocus={() => setHeartFocused(true)}
          onBlur={() => setHeartFocused(false)}
          style={({ pressed }) => [
            styles.heart,
            heartFocused && focusRing,
            pressed && { opacity: 0.7 },
            { cursor: 'pointer' },
          ]}>
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={21}
            color={favorite ? colors.red : colors.ink}
          />
        </Pressable>
      </View>

      <View style={styles.head}>
        <AppText variant="caption" tone="muted">
          {product.category}
        </AppText>
        <AppText variant="display" style={styles.name}>
          {product.name}
        </AppText>
        <View style={styles.priceRow}>
          <Price value={product.price} size="lg" tone="accent" />
          {product.originalPrice ? (
            <AppText variant="body" tone="muted" style={styles.strike}>
              {formatRupiah(product.originalPrice)}
            </AppText>
          ) : null}
          {percent > 0 ? (
            <View style={styles.promoPill}>
              <AppText variant="caption" tone="amber" style={styles.promoText}>
                Hemat {formatRupiah((product.originalPrice ?? product.price) - product.price)}
              </AppText>
            </View>
          ) : null}
        </View>
        <AppText variant="caption" tone="muted">
          {product.unit} · Stok tersedia {product.stock}
        </AppText>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Ionicons name="storefront-outline" size={18} color={colors.red} />
          <AppText variant="label" style={styles.infoTitle}>
            Ambil di Koperasi
          </AppText>
          <AppText variant="caption" tone="muted">
            Gratis · tanpa alamat
          </AppText>
        </View>
        <View style={styles.infoCard}>
          <Ionicons name="bicycle-outline" size={18} color={colors.red} />
          <AppText variant="label" style={styles.infoTitle}>
            Antar ke Rumah
          </AppText>
          <AppText variant="caption" tone="muted">
            {formatRupiah(SHIPPING)} · gratis ≥ {formatRupiah(FREE_SHIPPING_MIN)}
          </AppText>
        </View>
      </View>

      <View style={styles.buyRow}>
        <QtyStepper
          value={qty}
          onChange={(next) => {
            setQty(next);
            setNotice(null);
          }}
          max={maxQty}
        />
        <Button
          label={remaining === 0 ? 'Stok penuh di keranjang' : 'Keranjang'}
          disabled={remaining === 0}
          onPress={add}
          style={styles.cartButton}
        />
      </View>
      <Button label="Beli Sekarang" onPress={buyNow} variant="secondary" />
      {notice ? (
        <AppText variant="label" tone="success" accessibilityLiveRegion="polite" style={styles.added}>
          {notice}
        </AppText>
      ) : null}

      <Divider />

      <View style={styles.section}>
        <AppText variant="subtitle">Tentang produk</AppText>
        <AppText variant="body" tone="muted">
          {product.summary}
        </AppText>
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">Detail</AppText>
        <View style={styles.specs}>
          <SpecRow label="Kategori" value={product.category} />
          <SpecRow label="Isi" value={product.unit.replace(/^Isi /, '')} />
          <SpecRow label="Status" value={product.isStaple ? 'Kebutuhan pokok' : 'Kebutuhan harian'} />
        </View>
      </View>
    </Screen>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.specRow}>
      <AppText variant="label" tone="muted">
        {label}
      </AppText>
      <AppText variant="label">{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  stateBox: {
    minHeight: 360,
  },
  heroWrap: {
    position: 'relative',
  },
  hero: {
    width: '100%',
    height: 210,
    borderRadius: 18,
  },
  badges: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    gap: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  badgeStaple: {
    backgroundColor: colors.navy,
  },
  badgePromo: {
    backgroundColor: colors.red,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10.5,
    lineHeight: 13,
    fontWeight: '700',
  },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  head: {
    gap: 2,
  },
  name: {
    fontSize: 24,
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  promoPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: colors.amberSoft,
  },
  promoText: {
    color: colors.amber,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  infoCard: {
    flex: 1,
    padding: 11,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: 3,
  },
  infoTitle: {
    marginTop: 3,
    fontSize: 12.5,
  },
  buyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  cartButton: {
    flex: 1,
  },
  added: {
    marginTop: -6,
  },
  section: {
    gap: 8,
  },
  specs: {
    gap: 8,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
});