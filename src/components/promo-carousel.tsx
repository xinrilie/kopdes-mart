import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppText } from '@/components/text';
import { colors, fonts } from '@/theme';

type Tone = 'red' | 'navy' | 'cream';

type Slide = {
  tag: string;
  title: string;
  body: string;
  cta: string;
  emoji: string;
  badge?: string;
  filter?: string;
  tone: Tone;
};

const slides: Slide[] = [
  {
    tag: 'PROMO SPESIAL',
    title: 'Hemat Sembako',
    body: 'Potongan hingga Rp10.000 untuk kebutuhan pokok pilihan.',
    cta: 'Lihat Promo',
    emoji: '🍚',
    badge: '-13%',
    filter: 'Promo',
    tone: 'red',
  },
  {
    tag: 'AMBIL DI KOPERASI',
    title: 'Gratis, tanpa alamat',
    body: 'Pesan dari rumah, ambil di gerai koperasi desa.',
    cta: 'Lihat Produk',
    emoji: '🏪',
    tone: 'navy',
  },
  {
    tag: 'ANTAR KE RUMAH',
    title: 'Gratis ≥ Rp150.000',
    body: 'Belanja kebutuhan harian, diantar sampai rumah.',
    cta: 'Mulai Belanja',
    emoji: '🛵',
    tone: 'cream',
  },
];

type Palette = {
  bg: string;
  ink: string;
  sub: string;
  pill: string;
  pillInk: string;
  ring: string;
  ctaBg: string;
  ctaInk: string;
  notch: string;
  dot: string;
  dotActive: string;
};

const palettes: Record<Tone, Palette> = {
  red: {
    bg: colors.red,
    ink: colors.white,
    sub: 'rgba(255,255,255,0.92)',
    pill: 'rgba(255,255,255,0.18)',
    pillInk: colors.white,
    ring: 'rgba(255,255,255,0.16)',
    ctaBg: colors.white,
    ctaInk: colors.red,
    notch: colors.bg,
    dot: 'rgba(255,255,255,0.5)',
    dotActive: colors.white,
  },
  navy: {
    bg: colors.navy,
    ink: colors.white,
    sub: 'rgba(255,255,255,0.9)',
    pill: 'rgba(255,255,255,0.16)',
    pillInk: colors.white,
    ring: 'rgba(255,255,255,0.14)',
    ctaBg: colors.white,
    ctaInk: colors.navy,
    notch: colors.bg,
    dot: 'rgba(255,255,255,0.5)',
    dotActive: colors.white,
  },
  cream: {
    bg: colors.papanWhite,
    ink: colors.navy,
    sub: colors.muted,
    pill: colors.redSoft,
    pillInk: colors.red,
    ring: colors.redSoft,
    ctaBg: colors.red,
    ctaInk: colors.white,
    notch: colors.bg,
    dot: 'rgba(22,58,102,0.3)',
    dotActive: colors.navy,
  },
};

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

  const activePalette = palettes[slides[active]?.tone ?? 'red'];

  return (
    <View
      style={[styles.wrap, { backgroundColor: activePalette.bg }]}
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
        {slides.map((slide) => {
          const p = palettes[slide.tone];
          return (
            <Pressable
              key={slide.tag}
              accessibilityRole="button"
              accessibilityLabel={`${slide.title}. ${slide.cta}`}
              onPress={() => onPress(slide.filter)}
              style={({ pressed }) => [{ width: width || 320 }, pressed && { opacity: 0.94 }]}>
              <View style={[styles.card, { backgroundColor: p.bg }]}>
                <View style={styles.body}>
                  <View style={[styles.tagPill, { backgroundColor: p.pill }]}>
                    <AppText style={[styles.tagText, { color: p.pillInk }]}>{slide.tag}</AppText>
                  </View>
                  <AppText style={[styles.title, { color: p.ink }]} numberOfLines={1}>
                    {slide.title}
                  </AppText>
                  <AppText style={[styles.text, { color: p.sub }]}>{slide.body}</AppText>
                  <View style={[styles.cta, { backgroundColor: p.ctaBg }]}>
                    <AppText style={[styles.ctaText, { color: p.ctaInk }]}>{slide.cta}</AppText>
                  </View>
                </View>
                <View style={[styles.art, { borderColor: p.ring }]}>
                  <View style={[styles.artInner, { backgroundColor: p.ring }]}>
                    <Text style={styles.emoji}>{slide.emoji}</Text>
                  </View>
                  {slide.badge ? (
                    <View style={styles.badge}>
                      <AppText style={styles.badgeText}>{slide.badge}</AppText>
                    </View>
                  ) : null}
                </View>
                <View pointerEvents="none" style={[styles.notch, styles.notchTop, { backgroundColor: p.notch }]} />
                <View pointerEvents="none" style={[styles.notch, styles.notchBottom, { backgroundColor: p.notch }]} />
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
      <View pointerEvents="none" style={styles.dots}>
        {slides.map((slide, index) => (
          <View
            key={slide.tag}
            style={[
              styles.dot,
              { backgroundColor: index === active ? activePalette.dotActive : activePalette.dot },
              index === active && styles.dotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 150,
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 14,
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  body: {
    flex: 1,
    paddingRight: 12,
  },
  tagPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 8.5,
    lineHeight: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  title: {
    fontFamily: fonts.display,
    fontWeight: '700',
    fontSize: 21,
    lineHeight: 25,
    marginTop: 7,
  },
  text: {
    fontSize: 11.5,
    lineHeight: 15.5,
    marginTop: 3,
    maxWidth: 195,
  },
  cta: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 6,
    marginTop: 9,
  },
  ctaText: {
    fontSize: 10.5,
    lineHeight: 14,
    fontWeight: '700',
  },
  art: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  artInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 32,
    lineHeight: 38,
  },
  badge: {
    position: 'absolute',
    top: -4,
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
  notch: {
    position: 'absolute',
    right: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  notchTop: {
    top: -8,
  },
  notchBottom: {
    bottom: -8,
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
  },
  dotActive: {
    width: 16,
  },
});
