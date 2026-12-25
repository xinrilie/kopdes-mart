import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppText } from '@/components/text';
import { colors, fonts } from '@/theme';

type Slide = {
  tag: string;
  title: string;
  body: string;
  cta: string;
  emoji: string;
  badge?: string;
  filter?: string;
};

const slides: Slide[] = [
  {
    tag: 'PROMO SPESIAL',
    title: 'Hemat Sembako Pokok',
    body: 'Potongan hingga Rp10.000 untuk kebutuhan pokok pilihan.',
    cta: 'Lihat Promo',
    emoji: '🍚',
    badge: '-13%',
    filter: 'Promo',
  },
  {
    tag: 'AMBIL DI KOPERASI',
    title: 'Gratis, tanpa alamat',
    body: 'Pesan dari rumah, ambil di gerai koperasi desa.',
    cta: 'Lihat Produk',
    emoji: '🏪',
  },
  {
    tag: 'ANTAR KE RUMAH',
    title: 'Gratis ≥ Rp150.000',
    body: 'Belanja kebutuhan harian, diantar sampai rumah.',
    cta: 'Mulai Belanja',
    emoji: '🛵',
  },
];

export function PromoCarousel({ onPress }: { onPress: (filter?: string) => void }) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (width <= 0) return;
    const timer = setTimeout(() => {
      const next = (active + 1) % slides.length;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setActive(next);
    }, 4000);
    return () => clearTimeout(timer);
  }, [width, active]);

  return (
    <View
      style={styles.wrap}
      onLayout={(event) => setWidth(Math.round(event.nativeEvent.layout.width))}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(event) => {
          if (width <= 0) return;
          const next = Math.min(
            slides.length - 1,
            Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width)),
          );
          if (next !== active) setActive(next);
        }}>
        {slides.map((slide) => (
          <Pressable
            key={slide.tag}
            accessibilityRole="button"
            accessibilityLabel={`${slide.title}. ${slide.cta}`}
            onPress={() => onPress(slide.filter)}
            style={{ width: width || 320 }}>
            <View style={styles.card}>
              <View pointerEvents="none" style={styles.roof1} />
              <View pointerEvents="none" style={styles.roof2} />
              <View pointerEvents="none" style={styles.glow} />
              <View style={styles.body}>
                <View style={styles.tagPill}>
                  <AppText style={styles.tagText}>{slide.tag}</AppText>
                </View>
                <AppText style={styles.title} numberOfLines={1}>
                  {slide.title}
                </AppText>
                <AppText style={styles.text}>{slide.body}</AppText>
                <View style={styles.cta}>
                  <AppText style={styles.ctaText}>{slide.cta}</AppText>
                </View>
              </View>
              <View style={styles.art}>
                <Text style={styles.emoji}>{slide.emoji}</Text>
                {slide.badge ? (
                  <View style={styles.badge}>
                    <AppText style={styles.badgeText}>{slide.badge}</AppText>
                  </View>
                ) : null}
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <View pointerEvents="none" style={styles.dots}>
        {slides.map((slide, index) => (
          <View key={slide.tag} style={[styles.dot, index === active && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 142,
    borderRadius: 18,
    overflow: 'hidden',
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.red,
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  roof1: {
    position: 'absolute',
    right: -34,
    top: -30,
    width: 0,
    height: 0,
    borderLeftWidth: 120,
    borderRightWidth: 120,
    borderBottomWidth: 90,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(255,255,255,0.08)',
    transform: [{ rotate: '18deg' }],
  },
  roof2: {
    position: 'absolute',
    right: 10,
    bottom: -46,
    width: 0,
    height: 0,
    borderLeftWidth: 86,
    borderRightWidth: 86,
    borderBottomWidth: 64,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(255,255,255,0.06)',
    transform: [{ rotate: '-14deg' }],
  },
  glow: {
    position: 'absolute',
    right: 18,
    top: 14,
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  body: {
    flex: 1,
    paddingRight: 10,
  },
  tagPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    color: colors.white,
    fontSize: 8.5,
    lineHeight: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  title: {
    fontFamily: fonts.display,
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 24,
    color: colors.white,
    marginTop: 6,
  },
  text: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
    maxWidth: 210,
  },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 8,
  },
  ctaText: {
    color: colors.red,
    fontSize: 10.5,
    lineHeight: 14,
    fontWeight: '700',
  },
  art: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 38,
    lineHeight: 44,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.ink,
    fontFamily: fonts.display,
    fontWeight: '700',
    fontSize: 10,
  },
  dots: {
    position: 'absolute',
    bottom: 10,
    right: 14,
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    width: 16,
    backgroundColor: colors.white,
  },
});