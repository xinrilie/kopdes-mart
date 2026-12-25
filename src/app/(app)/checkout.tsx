import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, TextLink } from '@/components/button';
import { Header } from '@/components/header';
import { Divider, Screen } from '@/components/layout';
import { EmptyState } from '@/components/states';
import { AppText } from '@/components/text';
import { FREE_SHIPPING_MIN, SHIPPING, formatRupiah, shippingFor, type Fulfillment } from '@/lib/format';
import { useApp } from '@/store/app-store';
import { colors, focusRing, radius, space } from '@/theme';

export default function CheckoutScreen() {
  const router = useRouter();
  const { user, cartLines, subtotal, placeOrder } = useApp();
  const [fulfillment, setFulfillment] = useState<Fulfillment>('antar');
  const [focused, setFocused] = useState<Fulfillment | null>(null);

  if (!user) {
    return (
      <Screen>
        <Header title="Checkout" />
        <View style={styles.stateBox}>
          <EmptyState
            title="Masuk dulu untuk checkout"
            body="Keranjangmu tetap tersimpan. Masuk atau daftar dulu, lalu lanjutkan pesanan."
            actionLabel="Masuk"
            onAction={() => router.replace('/login')}
          />
        </View>
      </Screen>
    );
  }

  if (cartLines.length === 0) {
    return (
      <Screen>
        <Header title="Checkout" />
        <View style={styles.stateBox}>
          <EmptyState
            title="Belum ada yang dibeli"
            body="Tambahkan produk ke keranjang sebelum checkout."
            actionLabel="Mulai belanja"
            onAction={() => router.replace('/')}
          />
        </View>
      </Screen>
    );
  }

  const shipping = shippingFor(subtotal, fulfillment);
  const hasAddress = Boolean(user.address.trim());
  const needsAddress = fulfillment === 'antar' && !hasAddress;
  const remaining = FREE_SHIPPING_MIN - subtotal;

  const submit = () => {
    if (needsAddress) {
      router.push('/address');
      return;
    }
    const order = placeOrder(fulfillment);
    if (order) router.replace('/orders');
  };

  return (
    <Screen>
      <Header title="Checkout" />

      <View style={styles.section}>
        <AppText variant="subtitle">Metode pengambilan</AppText>
        <View accessibilityRole="radiogroup" style={styles.methods}>
          <MethodCard
            active={fulfillment === 'ambil'}
            focused={focused === 'ambil'}
            icon="storefront-outline"
            title="Ambil di Koperasi"
            caption="Gratis · tanpa alamat, ambil di gerai koperasi desa."
            onPress={() => setFulfillment('ambil')}
            onFocus={() => setFocused('ambil')}
            onBlur={() => setFocused(null)}
          />
          <MethodCard
            active={fulfillment === 'antar'}
            focused={focused === 'antar'}
            icon="bicycle-outline"
            title="Antar ke Rumah"
            caption={`${formatRupiah(SHIPPING)} · gratis untuk belanja ≥ ${formatRupiah(FREE_SHIPPING_MIN)}.`}
            onPress={() => setFulfillment('antar')}
            onFocus={() => setFocused('antar')}
            onBlur={() => setFocused(null)}
          />
        </View>
      </View>

      {fulfillment === 'antar' ? (
        <View style={styles.addressCard}>
          <Ionicons name="location-outline" size={20} color={colors.muted} />
          <View style={styles.addressBody}>
            <AppText variant="caption" tone="muted">
              Alamat pengantaran
            </AppText>
            <AppText variant="body" numberOfLines={3}>
              {hasAddress ? user.address : 'Belum diisi'}
            </AppText>
          </View>
          <TextLink label={hasAddress ? 'Ubah' : 'Isi'} onPress={() => router.push('/address')} />
        </View>
      ) : null}

      <View style={styles.card}>
        <AppText variant="subtitle">Ringkasan pesanan</AppText>
        <View style={styles.lines}>
          {cartLines.map((line) => (
            <View key={line.productId} style={styles.line}>
              <AppText variant="body" tone="muted" style={styles.lineName} numberOfLines={2}>
                {line.qty} × {line.product.name}
              </AppText>
              <AppText variant="body">{formatRupiah(line.product.price * line.qty)}</AppText>
            </View>
          ))}
        </View>
        <Divider />
        <View style={styles.totals}>
          <Row label="Subtotal" value={formatRupiah(subtotal)} />
          <Row
            label={fulfillment === 'ambil' ? 'Ambil di koperasi' : 'Antar ke rumah'}
            value={shipping === 0 ? 'Gratis' : formatRupiah(shipping)}
          />
          <Divider />
          <Row label="Total" value={formatRupiah(subtotal + shipping)} strong />
        </View>
        {fulfillment === 'antar' && shipping > 0 && remaining > 0 ? (
          <AppText variant="caption" tone="muted">
            Tambah belanja {formatRupiah(remaining)} lagi untuk gratis ongkir.
          </AppText>
        ) : null}
      </View>

      <Button label={needsAddress ? 'Lengkapi alamat dulu' : 'Buat Pesanan'} onPress={submit} />
      <AppText variant="caption" tone="muted" style={styles.note}>
        Pembayaran disimulasikan. Tidak ada transaksi sungguhan di aplikasi demo ini.
      </AppText>
    </Screen>
  );
}

function MethodCard({
  active,
  focused,
  icon,
  title,
  caption,
  onPress,
  onFocus,
  onBlur,
}: {
  active: boolean;
  focused: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  caption: string;
  onPress: () => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={title}
      onPress={onPress}
      onFocus={onFocus}
      onBlur={onBlur}
      style={({ pressed }) => [
        styles.method,
        active && styles.methodActive,
        focused && focusRing,
        pressed && { opacity: 0.85 },
        { cursor: 'pointer' },
      ]}>
      <View style={[styles.methodIcon, active && styles.methodIconActive]}>
        <Ionicons name={icon} size={19} color={active ? colors.red : colors.muted} />
      </View>
      <View style={styles.methodBody}>
        <AppText variant="strong">{title}</AppText>
        <AppText variant="caption" tone="muted">
          {caption}
        </AppText>
      </View>
      <View style={[styles.radio, active && styles.radioActive]}>
        {active ? <View style={styles.radioDot} /> : null}
      </View>
    </Pressable>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.row}>
      <AppText variant={strong ? 'strong' : 'body'} tone={strong ? 'ink' : 'muted'}>
        {label}
      </AppText>
      <AppText variant={strong ? 'strong' : 'body'}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  stateBox: {
    minHeight: 380,
  },
  section: {
    gap: 10,
  },
  methods: {
    gap: 10,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
  },
  methodActive: {
    borderColor: colors.red,
    borderWidth: 1.5,
    backgroundColor: colors.papanWhite,
  },
  methodIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.field,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodIconActive: {
    backgroundColor: colors.redSoft,
  },
  methodBody: {
    flex: 1,
    gap: 1,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    borderColor: colors.red,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.red,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  addressBody: {
    flex: 1,
    gap: 1,
  },
  card: {
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: 10,
  },
  lines: {
    gap: space.sm,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  lineName: {
    flex: 1,
  },
  totals: {
    gap: space.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  note: {
    textAlign: 'center',
  },
});