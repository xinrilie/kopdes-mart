import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, TextLink } from '@/components/button';
import { Screen } from '@/components/layout';
import { ProductArt } from '@/components/product-art';
import { QtyStepper } from '@/components/qty-stepper';
import { Sheet } from '@/components/sheet';
import { EmptyState, SkeletonList } from '@/components/states';
import { AppText, Price } from '@/components/text';
import { productsByIds } from '@/data/products';
import { formatRupiah } from '@/lib/format';
import { useApp } from '@/store/app-store';
import { colors, radius, space } from '@/theme';

const rekomendasi = productsByIds(['tisu-wajah', 'sabun-mandi']);

export default function CartScreen() {
  const router = useRouter();
  const { user, hydrated, cartLines, cartCount, subtotal, setQty, removeFromCart, addToCart } = useApp();
  const [pendingRemove, setPendingRemove] = useState<string | null>(null);
  const [lastRemoved, setLastRemoved] = useState<{
    productId: string;
    qty: number;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!lastRemoved) return;
    const timer = setTimeout(() => setLastRemoved(null), 5000);
    return () => clearTimeout(timer);
  }, [lastRemoved]);

  const confirmRemove = () => {
    if (!pendingRemove) return;
    const line = cartLines.find((item) => item.productId === pendingRemove);
    removeFromCart(pendingRemove);
    setPendingRemove(null);
    if (line) {
      setLastRemoved({ productId: line.productId, qty: line.qty, name: line.product.name });
    }
  };

  const undoRemove = () => {
    if (!lastRemoved) return;
    addToCart(lastRemoved.productId, lastRemoved.qty);
    setLastRemoved(null);
  };

  const checkout = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push('/checkout');
  };

  const toast = lastRemoved ? (
    <View accessibilityLiveRegion="polite" role="alert" style={styles.toast}>
      <AppText variant="label" style={styles.toastText} numberOfLines={1}>
        {lastRemoved.name} dihapus
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Urungkan hapus ${lastRemoved.name}`}
        onPress={undoRemove}
        style={({ pressed }) => [styles.toastAction, pressed && { opacity: 0.7 }]}>
        <AppText variant="label" style={styles.toastActionText}>
          Urungkan
        </AppText>
      </Pressable>
    </View>
  ) : undefined;

  return (
    <Screen overlay={toast}>
      <View style={styles.titleRow}>
        <AppText variant="display" style={styles.title}>
          Keranjang
        </AppText>
        {cartLines.length > 0 ? (
          <AppText variant="caption" tone="muted">
            {cartCount} barang
          </AppText>
        ) : null}
      </View>

      {!hydrated ? (
        <SkeletonList label="Memuat keranjang" rows={3} />
      ) : cartLines.length === 0 ? (
        <View style={styles.stateBox}>
          <EmptyState
            title="Keranjang masih kosong"
            body="Yuk isi dengan sembako dan kebutuhan harian dari koperasi desa."
            actionLabel="Mulai belanja"
            onAction={() => router.navigate('/')}
          />
        </View>
      ) : (
        <>
          <View style={styles.lines}>
            {cartLines.map((line) => (
              <View key={line.productId} style={styles.line}>
                <ProductArt emoji={line.product.emoji} emojiSize={32} style={styles.thumb} />
                <View style={styles.lineBody}>
                  <AppText variant="strong" numberOfLines={2}>
                    {line.product.name}
                  </AppText>
                  <AppText variant="caption" tone="muted">
                    {line.product.unit}
                  </AppText>
                  <Price value={line.product.price} size="sm" />
                  <View style={styles.lineActions}>
                    <QtyStepper
                      value={line.qty}
                      onChange={(next) => setQty(line.productId, next)}
                      max={line.product.stock}
                    />
                    <TextLink
                      label="Hapus"
                      tone="muted"
                      onPress={() => setPendingRemove(line.productId)}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.summary}>
            <SummaryRow label="Subtotal" value={formatRupiah(subtotal)} />
            <View style={styles.divider} />
            <SummaryRow label="Total" value={formatRupiah(subtotal)} strong />
            <AppText variant="caption" tone="muted" style={styles.shipNote}>
              Ongkir dihitung saat checkout. Ambil di koperasi gratis; antar ke rumah gratis untuk
              belanja ≥ Rp150.000.
            </AppText>
          </View>

          {pendingRemove ? (
            <Sheet
              visible={true}
              onClose={() => setPendingRemove(null)}
              title="Hapus dari keranjang?">
              <AppText variant="body" tone="muted">
                Yakin menghapus{' '}
                {cartLines.find((line) => line.productId === pendingRemove)?.product.name ?? 'item'}?
              </AppText>
              <Button label="Hapus" onPress={confirmRemove} />
              <Button
                label="Batal"
                variant="secondary"
                onPress={() => setPendingRemove(null)} />
            </Sheet>
          ) : null}

          <Button label="Checkout" onPress={checkout} />

          <View style={styles.reco}>
            <AppText variant="subtitle">Sering dibeli bersamaan</AppText>
            <View style={styles.recoGrid}>
              {rekomendasi.map((product) => (
                <Pressable
                  key={product.id}
                  accessibilityRole="link"
                  accessibilityLabel={`${product.name}, ${formatRupiah(product.price)}`}
                  onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
                  style={({ pressed }) => [styles.recoCard, pressed && { opacity: 0.9 }, { cursor: 'pointer' }]}>
                  <ProductArt emoji={product.emoji} emojiSize={30} style={styles.recoArt} />
                  <AppText variant="label" numberOfLines={2} style={styles.recoName}>
                    {product.name}
                  </AppText>
                  <Price value={product.price} size="sm" />
                </Pressable>
              ))}
            </View>
          </View>
        </>
      )}
    </Screen>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View style={styles.summaryRow}>
      <AppText variant={strong ? 'strong' : 'body'} tone={strong ? 'ink' : 'muted'}>
        {label}
      </AppText>
      <AppText variant={strong ? 'strong' : 'body'}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 25,
    lineHeight: 31,
  },
  stateBox: {
    minHeight: 380,
  },
  lines: {
    gap: space.lg,
  },
  line: {
    flexDirection: 'row',
    gap: space.md,
  },
  thumb: {
    width: 76,
    height: 76,
    borderRadius: 14,
  },
  lineBody: {
    flex: 1,
    gap: 2,
  },
  lineActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: space.xs,
  },
  summary: {
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: space.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
  },
  shipNote: {
    marginTop: 2,
  },
  reco: {
    gap: space.md,
    marginTop: space.xs,
  },
  recoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recoCard: {
    width: '48.2%',
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: 4,
  },
  recoArt: {
    height: 62,
    borderRadius: 10,
    marginBottom: 2,
  },
  recoName: {
    minHeight: 32,
    fontSize: 12,
    lineHeight: 16,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    maxWidth: '100%',
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.navy,
    boxShadow: '0 8px 20px rgba(22, 58, 102, 0.25)',
    elevation: 6,
  },
  toastText: {
    flexShrink: 1,
    color: colors.white,
  },
  toastAction: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
  },
  toastActionText: {
    color: colors.gold,
    fontWeight: '700',
  },
});