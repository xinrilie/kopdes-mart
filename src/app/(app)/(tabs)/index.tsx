import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Papan } from '@/components/brand';
import { PromoCarousel } from '@/components/promo-carousel';
import { ProductCard } from '@/components/product-card';
import { AppText } from '@/components/text';
import { categories, productsByIds } from '@/data/products';
import { useApp } from '@/store/app-store';
import { colors, layout } from '@/theme';

const filters = ['Semua', ...categories];
const kebutuhanPokok = productsByIds(['beras-premium', 'minyak-goreng']);
const palingLaris = productsByIds(['gula-pasir', 'mie-instan']);

export default function HomeScreen() {
  const router = useRouter();
  const { user, addToCart } = useApp();
  const firstName = user?.name.split(' ')[0];

  const openProduk = (filter?: string) => {
    if (filter) router.push({ pathname: '/produk', params: { filter } });
    else router.push('/produk');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        role="main"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {firstName ? (
          <View style={styles.greeting}>
            <AppText variant="subtitle" style={styles.greetName}>
              Halo, {firstName}
            </AppText>
            <AppText variant="caption" tone="muted">
              Belanja kebutuhan harian dari koperasi desa.
            </AppText>
          </View>
        ) : null}

        <Papan variant="slim" />

        <Pressable
          accessibilityRole="search"
          accessibilityLabel="Cari produk"
          onPress={() => openProduk()}
          style={({ pressed }) => [styles.search, pressed && { opacity: 0.85 }, { cursor: 'pointer' }]}>
          <Ionicons name="search-outline" size={19} color={colors.muted} />
          <AppText variant="body" tone="muted" style={styles.searchText}>
            Cari beras, minyak, sabun...
          </AppText>
        </Pressable>

        <PromoCarousel onPress={openProduk} />

        <View style={styles.sectionHead}>
          <AppText variant="title" style={styles.sectionTitle}>
            Kebutuhan Pokok
          </AppText>
          <Pressable
            accessibilityRole="link"
            onPress={() => openProduk()}
            hitSlop={8}
            style={{ cursor: 'pointer' }}>
            <AppText variant="label" tone="accent">
              Lihat semua
            </AppText>
          </Pressable>
        </View>
        <View style={styles.grid}>
          {kebutuhanPokok.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={() => addToCart(product.id)}
            />
          ))}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {filters.map((item) => {
            const active = item === 'Semua';
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityLabel={`Lihat kategori ${item}`}
                onPress={() => openProduk(item)}
                style={({ pressed }) => [
                  styles.chip,
                  active && styles.chipActive,
                  pressed && { opacity: 0.8 },
                  { cursor: 'pointer' },
                ]}>
                <AppText variant="label" tone={active ? 'inverse' : 'ink'}>
                  {item}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHead}>
          <AppText variant="title" style={styles.sectionTitle}>
            Paling Laris
          </AppText>
          <Pressable
            accessibilityRole="link"
            onPress={() => openProduk()}
            hitSlop={8}
            style={{ cursor: 'pointer' }}>
            <AppText variant="label" tone="accent">
              Lihat semua
            </AppText>
          </Pressable>
        </View>
        <View style={styles.gridLast}>
          {palingLaris.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={() => addToCart(product.id)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingHorizontal: layout.gutter,
    paddingTop: 6,
    paddingBottom: 28,
    maxWidth: layout.maxWidth,
    width: '100%',
    alignSelf: 'center',
  },
  greeting: {
    marginBottom: 10,
    gap: 1,
  },
  greetName: {
    fontSize: 16,
  },
  search: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchText: {
    fontSize: 13.5,
  },
  sectionHead: {
    marginTop: 18,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 19,
    lineHeight: 24,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gridLast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chips: {
    marginTop: 16,
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  chipActive: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
});