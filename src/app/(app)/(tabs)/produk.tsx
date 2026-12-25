import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMini } from '@/components/brand';
import { ProductCard } from '@/components/product-card';
import { SearchBar } from '@/components/search-bar';
import { Sheet } from '@/components/sheet';
import { EmptyState } from '@/components/states';
import { AppText } from '@/components/text';
import { categories, products } from '@/data/products';
import { useApp } from '@/store/app-store';
import { colors, layout } from '@/theme';

const filterOptions = ['Semua', ...categories, 'Promo', 'Favorit'];

type SortKey = 'laris' | 'murah' | 'mahal' | 'nama';

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'laris', label: 'Paling Laris' },
  { key: 'murah', label: 'Termurah' },
  { key: 'mahal', label: 'Termahal' },
  { key: 'nama', label: 'Nama A–Z' },
];

export default function ProdukScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ filter?: string }>();
  const { user, favorites, addToCart } = useApp();

  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [sort, setSort] = useState<SortKey>('laris');
  const [sortOpen, setSortOpen] = useState(false);

  const paramFilter = Array.isArray(params.filter) ? params.filter[0] : params.filter;
  const filter = paramFilter && filterOptions.includes(paramFilter) ? paramFilter : 'Semua';

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const visible = useMemo(() => {
    const needle = debounced.trim().toLowerCase();
    const list = products.filter((product) => {
      const byFilter =
        filter === 'Semua'
          ? true
          : filter === 'Promo'
            ? Boolean(product.originalPrice)
            : filter === 'Favorit'
              ? favorites.includes(product.id)
              : product.category === filter;
      const byQuery =
        needle.length === 0 ||
        product.name.toLowerCase().includes(needle) ||
        product.summary.toLowerCase().includes(needle) ||
        product.category.toLowerCase().includes(needle);
      return byFilter && byQuery;
    });
    return [...list].sort((a, b) => {
      if (sort === 'murah') return a.price - b.price;
      if (sort === 'mahal') return b.price - a.price;
      if (sort === 'nama') return a.name.localeCompare(b.name, 'id');
      return b.soldCount - a.soldCount;
    });
  }, [debounced, favorites, filter, sort]);

  const sortLabel = sortOptions.find((option) => option.key === sort)?.label ?? 'Paling Laris';

  const chooseFilter = (item: string) => {
    if (item === 'Favorit' && !user) {
      router.push('/login');
      return;
    }
    router.setParams({ filter: item === 'Semua' ? '' : item });
  };

  const reset = () => {
    setQuery('');
    setDebounced('');
    router.setParams({ filter: '' });
  };

  const emptyTitle = filter === 'Favorit' ? 'Belum ada favorit' : 'Produk tidak ditemukan';
  const emptyBody =
    filter === 'Favorit'
      ? 'Tekan ikon hati di halaman produk untuk menyimpannya di sini.'
      : 'Coba kata kunci lain atau pilih kategori yang berbeda.';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        role="main"
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <BrandMini />

        <View style={styles.titleRow}>
          <AppText variant="display" style={styles.title}>
            Produk
          </AppText>
          <AppText variant="caption" tone="muted">
            {visible.length} produk
          </AppText>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Cari beras, minyak, sabun..."
          autoCapitalize="none"
          returnKeyType="search"
          style={styles.searchInput}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {filterOptions.map((item) => {
            const active = filter === item;
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`Filter ${item}`}
                onPress={() => chooseFilter(item)}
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

        <View style={styles.toolbar}>
          <AppText variant="caption" tone="muted">
            {visible.length} produk
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Urutkan, ${sortLabel}`}
            onPress={() => setSortOpen(true)}
            style={({ pressed }) => [styles.sortPill, pressed && { opacity: 0.8 }, { cursor: 'pointer' }]}>
            <AppText variant="label">{sortLabel}</AppText>
            <Ionicons name="chevron-down" size={14} color={colors.muted} />
          </Pressable>
        </View>

        {visible.length === 0 ? (
          <View style={styles.stateBox}>
            <EmptyState
              title={emptyTitle}
              body={emptyBody}
              actionLabel="Tampilkan semua"
              onAction={reset}
            />
          </View>
        ) : (
          <View style={styles.grid}>
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickAdd={() => addToCart(product.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <Sheet visible={sortOpen} onClose={() => setSortOpen(false)} title="Urutkan produk">
        <View accessibilityRole="radiogroup" style={styles.sortList}>
          {sortOptions.map((option) => {
            const active = sort === option.key;
            return (
              <Pressable
                key={option.key}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                accessibilityLabel={option.label}
                onPress={() => {
                  setSort(option.key);
                  setSortOpen(false);
                }}
                style={({ pressed }) => [
                  styles.sortRow,
                  active && styles.sortRowActive,
                  pressed && { opacity: 0.85 },
                  { cursor: 'pointer' },
                ]}>
                <AppText variant={active ? 'strong' : 'body'}>{option.label}</AppText>
                {active ? <Ionicons name="checkmark-circle" size={20} color={colors.red} /> : null}
              </Pressable>
            );
          })}
        </View>
      </Sheet>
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
    paddingTop: 10,
    paddingBottom: 28,
    maxWidth: layout.maxWidth,
    width: '100%',
    alignSelf: 'center',
  },
  titleRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 25,
    lineHeight: 31,
  },
  searchInput: {
    marginTop: 12,
  },
  chips: {
    marginTop: 14,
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
  toolbar: {
    marginTop: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sortPill: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  stateBox: {
    minHeight: 300,
  },
  sortList: {
    gap: 8,
  },
  sortRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  sortRowActive: {
    borderColor: colors.red,
    backgroundColor: colors.redSoft,
  },
});