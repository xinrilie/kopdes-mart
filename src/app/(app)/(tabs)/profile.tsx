import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { BrandMini } from '@/components/brand';
import { Button, TextLink } from '@/components/button';
import { Screen } from '@/components/layout';
import { ProductArt } from '@/components/product-art';
import { Sheet } from '@/components/sheet';
import { SkeletonList } from '@/components/states';
import { AppText, Price } from '@/components/text';
import { productsByIds } from '@/data/products';
import { formatRupiah } from '@/lib/format';
import { useApp } from '@/store/app-store';
import { colors, radius } from '@/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, hydrated, orders, favorites, logout } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const initials =
    user?.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'K';

  const favoriteProducts = productsByIds(favorites);

  if (!hydrated) {
    return (
      <Screen>
        <SkeletonList label="Memuat profil" rows={3} />
      </Screen>
    );
  }

  return (
    <Screen>
      <BrandMini />

      <AppText variant="display" style={styles.title}>
        Profil
      </AppText>

      {user ? (
        <View style={styles.card}>
          <View style={styles.avatar}>
            <AppText style={styles.initials}>{initials}</AppText>
          </View>
          <View style={styles.identityBody}>
            <AppText variant="subtitle" numberOfLines={1}>
              {user.name}
            </AppText>
            <AppText variant="caption" tone="muted" numberOfLines={1}>
              {user.email}
            </AppText>
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={22} color={colors.red} />
          </View>
          <View style={styles.identityBody}>
            <AppText variant="subtitle">Belum masuk</AppText>
            <AppText variant="caption" tone="muted">
              Masuk untuk menyimpan favorit, alamat, dan pesanan.
            </AppText>
          </View>
          <Button
            label="Masuk"
            onPress={() => router.push('/login')}
            style={styles.smallButton}
          />
        </View>
      )}

      <View style={styles.section}>
        <AppText variant="subtitle">Favorit</AppText>
        {!user ? (
          <View style={styles.favPrompt}>
            <Ionicons name="heart-outline" size={20} color={colors.red} />
            <AppText variant="body" tone="muted" style={styles.favPromptText}>
              Masuk dulu untuk menyimpan produk favorit.
            </AppText>
            <TextLink label="Masuk" onPress={() => router.push('/login')} />
          </View>
        ) : favoriteProducts.length === 0 ? (
          <View style={styles.favPrompt}>
            <Ionicons name="heart-outline" size={20} color={colors.faint} />
            <AppText variant="caption" tone="muted" style={styles.favPromptText}>
              Belum ada favorit. Tekan ikon hati di halaman produk untuk menyimpannya di sini.
            </AppText>
          </View>
        ) : (
          <View style={styles.favGrid}>
            {favoriteProducts.map((product) => (
              <Pressable
                key={product.id}
                accessibilityRole="link"
                accessibilityLabel={`${product.name}, ${formatRupiah(product.price)}`}
                onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
                style={({ pressed }) => [styles.favTile, pressed && { opacity: 0.9 }, { cursor: 'pointer' }]}>
                <ProductArt emoji={product.emoji} emojiSize={30} style={styles.favArt} />
                <AppText variant="label" numberOfLines={1} style={styles.favName}>
                  {product.name}
                </AppText>
                <Price value={product.price} size="sm" />
              </Pressable>
            ))}
          </View>
        )}
      </View>

      <View style={styles.section}>
        <AppText variant="subtitle">Menu</AppText>
        <View style={styles.menu}>
          <MenuRow
            icon="location-outline"
            label="Alamat"
            value={user?.address ? 'Terisi' : 'Belum diisi'}
            onPress={() => router.push(user ? '/address' : '/login')}
          />
          <View style={styles.divider} />
          <MenuRow
            icon="receipt-outline"
            label="Pesanan Saya"
            value={user ? `${orders.length} pesanan` : undefined}
            onPress={() => router.push(user ? '/orders' : '/login')}
          />
          {user ? (
            <>
              <View style={styles.divider} />
              <MenuRow
                icon="log-out-outline"
                label="Keluar"
                onPress={() => setConfirmOpen(true)}
                destructive
              />
            </>
          ) : null}
        </View>
      </View>

      <View style={styles.footer}>
        <AppText variant="caption" style={styles.disclaimer}>
          KopdesMart adalah konsep demo portofolio, bukan aplikasi resmi Kementerian Koperasi.
        </AppText>
        <AppText variant="caption" style={styles.version}>
          v1.0 · Demo
        </AppText>
      </View>

      <Sheet visible={confirmOpen} onClose={() => setConfirmOpen(false)} title="Keluar dari akun?">
        <AppText variant="body" tone="muted">
          Keranjang tetap tersimpan di perangkat ini. Favorit disembunyikan sampai kamu masuk lagi.
        </AppText>
        <Button
          label="Keluar"
          onPress={() => {
            logout();
            setConfirmOpen(false);
          }}
        />
        <Button label="Batal" variant="secondary" onPress={() => setConfirmOpen(false)} />
      </Sheet>
    </Screen>
  );
}

function MenuRow({
  icon,
  label,
  value,
  onPress,
  destructive = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.7 }, { cursor: 'pointer' }]}>
      <Ionicons name={icon} size={19} color={destructive ? colors.red : colors.muted} />
      <AppText variant="strong" style={[styles.menuLabel, destructive && { color: colors.red }]}>
        {label}
      </AppText>
      <View style={styles.menuRight}>
        {value ? (
          <AppText variant="caption" tone="muted">
            {value}
          </AppText>
        ) : null}
        <Ionicons name="chevron-forward" size={16} color={colors.faint} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    lineHeight: 31,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.redSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontFamily: 'Bahnschrift',
    fontWeight: '700',
    fontSize: 17,
    color: colors.red,
  },
  identityBody: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  smallButton: {
    minHeight: 38,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  section: {
    gap: 10,
  },
  favPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  favPromptText: {
    flex: 1,
  },
  favGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  favTile: {
    width: '31.5%',
    padding: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: 4,
  },
  favArt: {
    height: 58,
    borderRadius: 10,
  },
  favName: {
    fontSize: 11.5,
    lineHeight: 15,
  },
  menu: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginLeft: 14,
  },
  footer: {
    alignItems: 'center',
    gap: 4,
    paddingTop: 4,
    paddingBottom: 8,
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.faint,
    maxWidth: 300,
  },
  version: {
    fontSize: 10.5,
    color: colors.faint,
  },
});