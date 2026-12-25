import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/text';
import { colors } from '@/theme';

const LOGO = require('../../assets/brand/kopdes-merah-putih.png');

export function BrandMini() {
  return (
    <View style={styles.miniRow}>
      <View style={styles.miniSlot}>
        <Image
          source={LOGO}
          style={styles.miniLogo}
          contentFit="contain"
          accessibilityLabel="Logo Koperasi Desa Merah Putih"
        />
      </View>
      <AppText style={styles.miniWord}>KOPDESMART</AppText>
    </View>
  );
}

// Papan nama koperasi: atap navy–merah, panel merah (logo resmi + wordmark + subline),
// strip putih (tagline di Login, info layanan di Home).
export function Papan({
  variant = 'slim',
  style,
}: {
  variant?: 'hero' | 'slim';
  style?: StyleProp<ViewStyle>;
}) {
  const hero = variant === 'hero';
  const [width, setWidth] = useState(0);
  const roofH = hero ? 30 : 15;
  const innerSide = width > 0 ? Math.max(0, (width - (hero ? 22 : 12)) / 2) : 0;
  const innerLeft = width > 0 ? (width - innerSide * 2) / 2 : 0;

  return (
    <View style={[styles.papan, style]}>
      <View
        style={[styles.roof, { height: roofH }]}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {width > 0 ? (
          <>
            <View
              pointerEvents="none"
              style={[
                styles.tri,
                {
                  borderLeftWidth: width / 2,
                  borderRightWidth: width / 2,
                  borderBottomWidth: roofH,
                  borderBottomColor: colors.navy,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.tri,
                {
                  left: innerLeft,
                  borderLeftWidth: innerSide,
                  borderRightWidth: innerSide,
                  borderBottomWidth: Math.max(1, roofH - 3),
                  borderBottomColor: colors.red,
                },
              ]}
            />
          </>
        ) : null}
      </View>

      <View style={[styles.panel, hero ? styles.panelHero : styles.panelSlim]}>
        <View style={hero ? styles.slotHero : styles.slotSlim}>
          <Image
            source={LOGO}
            style={styles.slotLogo}
            contentFit="contain"
            accessibilityLabel="Logo Koperasi Desa Merah Putih"
          />
        </View>
        <View style={[styles.pemisah, hero ? styles.pemisahHero : styles.pemisahSlim]} />
        <View style={styles.panelText}>
          <AppText style={[styles.word, hero ? styles.wordHero : styles.wordSlim]} numberOfLines={1}>
            KOPDESMART
          </AppText>
          <AppText
            style={[styles.sub, hero ? styles.subHero : styles.subSlim]}
            numberOfLines={hero ? 2 : 1}>
            {'Koperasi Desa • Gerai Sembako & Kebutuhan Harian'}
          </AppText>
        </View>
      </View>

      <View style={[styles.strip, { height: hero ? 44 : 25 }]}>
        <AppText
          style={[hero ? styles.stripHeroText : styles.stripSlimText]}
          numberOfLines={1}
          adjustsFontSizeToFit={!hero}
          minimumFontScale={0.85}>
          {hero
            ? 'Bangun Ekonomi Desa, Kokohkan Ekonomi Bangsa'
            : 'Buka 07.00–20.00 • Ambil di Koperasi • Antar ke Rumah'}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  miniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniSlot: {
    width: 36,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  miniLogo: {
    width: 30,
    height: 23,
  },
  miniWord: {
    fontFamily: 'Bahnschrift',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 1.1,
    color: colors.navy,
  },
  papan: {
    width: '100%',
    borderWidth: 2,
    borderColor: colors.navy,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  roof: {
    width: '100%',
    backgroundColor: colors.white,
  },
  tri: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  panel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.red,
  },
  panelHero: {
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  panelSlim: {
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  slotHero: {
    width: 84,
    height: 62,
    borderRadius: 14,
    backgroundColor: colors.white,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotSlim: {
    width: 68,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.white,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotLogo: {
    width: '100%',
    height: '100%',
  },
  pemisah: {
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  pemisahHero: {
    width: 1.2,
    height: 52,
    marginHorizontal: 10,
  },
  pemisahSlim: {
    width: 1,
    height: 32,
    marginHorizontal: 8,
  },
  panelText: {
    flex: 1,
    minWidth: 0,
  },
  word: {
    fontFamily: 'Bahnschrift',
    fontWeight: '700',
    color: colors.white,
  },
  wordHero: {
    fontSize: 26.5,
    lineHeight: 31,
    letterSpacing: 0.5,
  },
  wordSlim: {
    fontSize: 20.5,
    lineHeight: 24,
    letterSpacing: 0.4,
  },
  sub: {
    color: 'rgba(255,255,255,0.94)',
  },
  subHero: {
    fontSize: 8.4,
    lineHeight: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  subSlim: {
    fontSize: 7.8,
    lineHeight: 10.5,
    fontWeight: '600',
    marginTop: 1,
  },
  strip: {
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  stripHeroText: {
    fontFamily: 'Bahnschrift',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.2,
    color: colors.red,
  },
  stripSlimText: {
    fontWeight: '600',
    fontSize: 8.6,
    color: colors.navy,
  },
});