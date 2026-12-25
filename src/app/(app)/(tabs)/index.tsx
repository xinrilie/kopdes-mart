import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMini } from '@/components/brand';
import { PromoCarousel } from '@/components/promo-carousel';
import { ProductCard } from '@/components/product-card';
import { AppText } from '@/components/text';
import { categories, productsByIds } from '@/data/products';
import { useApp } from '@/store/app-store';
import { colors, layout } from '@/theme';

const kebutuhanPokok = productsByIds([
  'beras-premium',
  'minyak-goreng',
  'gula-pasir',
  'mie-instan',
]);
const palingLaris = productsByIds(['gula-pasir', 'mie-instan']);
const categoryEmoji: Record<(typeof categories)[number], string> = {
  Sembako: '🍚',
  'Rumah Tangga': '🧺',
  'Perawatan Diri': '🧼',
};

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

        <BrandMini />

        <Pressable
          accessibilityRole="search"
          accessibilityLabel="Cari produk"
          onPress={() => openProduk()}
          style={({ pressed }) => [styles.search, pressed && { opacity: 0.85 }, { cursor: 'pointer' }]}>
          <Ionicons name="search-outline" size={19} color={colors.muted} />
          <AppText variant="body" tone="muted" numberOfLines={1} style={styles.searchText}>
            Cari kebutuhan harian...
          </AppText>
        </Pressable>

        <PromoCarousel onPress={openProduk} />

        <View style={styles.cats}>
          {categories.map((category) => (
            <Pressable
              key={category}
              accessibilityRole="button"
              accessibilityLabel={`Kategori ${category}`}
              onPress={() => openProduk(category)}
              style={({ pressed }) => [
                styles.cat,
                pressed && { opacity: 0.82 },
                { cursor: 'pointer' },
              ]}>
              <View style={styles.catIcon}>
                <Text style={styles.catEmoji}>{categoryEmoji[category]}</Text>
              </View>
              <AppText style={styles.catLabel} numberOfLines={2}>
                {category}
              </AppText>
            </Pressable>
          ))}
        </View>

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
    flex: 1,
    fontSize: 13.5,
  },
  cats: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  cat: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  catIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catEmoji: {
    fontSize: 20,
    lineHeight: 25,
  },
  catLabel: {
    fontSize: 11.5,
    lineHeight: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.ink,
  },
  sectionHead: {
    marginTop: 20,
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
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  gridLast: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
});
