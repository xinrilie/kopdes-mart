import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, fonts } from '@/theme';

const LOGO = require('../../assets/brand/kopdes-merah-putih.png');
const NATIVE = Platform.OS !== 'web';

// Urutan: logo -> KOPDESMART -> garis aksen + subline -> tagline.
// full = pertama kali / update besar (4 tahap, ~1,9 dtk); !full = logo + wordmark statis (~0,7 dtk).
export function SplashOverlay({ full, onDone }: { full: boolean; onDone: () => void }) {
  const [values] = useState(() => ({
    logo: new Animated.Value(0),
    word: new Animated.Value(0),
    sub: new Animated.Value(0),
    tag: new Animated.Value(0),
    out: new Animated.Value(0),
  }));
  const { logo, word, sub, tag, out } = values;
  const [stage, setStage] = useState(full ? 1 : 2);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const after = (ms: number, fn: () => void) => {
      timers.push(setTimeout(() => { if (!cancelled) fn(); }, ms));
    };
    const fade = (value: Animated.Value, duration: number) =>
      Animated.timing(value, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: NATIVE,
      });

    AccessibilityInfo.isReduceMotionEnabled()
      .then((reduce) => {
        if (cancelled) return;
        if (reduce) {
          logo.setValue(1);
          word.setValue(1);
          sub.setValue(full ? 1 : 0);
          tag.setValue(full ? 1 : 0);
          setStage(full ? 4 : 2);
          after(full ? 1200 : 650, () => setFinishing(true));
          return;
        }
        if (!full) {
          Animated.sequence([
            Animated.parallel([fade(logo, 220), fade(word, 220), Animated.delay(60)]),
            Animated.delay(260),
          ]).start(() => { if (!cancelled) setFinishing(true); });
          return;
        }
        Animated.sequence([
          fade(logo, 320),
          Animated.delay(120),
          fade(word, 220),
          Animated.delay(110),
          fade(sub, 220),
          Animated.delay(110),
          fade(tag, 220),
          Animated.delay(380),
        ]).start(() => { if (!cancelled) setFinishing(true); });
        after(440, () => setStage(2));
        after(770, () => setStage(3));
        after(1100, () => setStage(4));
      })
      .catch(() => { if (!cancelled) setFinishing(true); });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [full, logo, word, sub, tag]);

  useEffect(() => {
    if (!finishing) return;
    let cancelled = false;
    Animated.timing(out, { toValue: 1, duration: 180, useNativeDriver: NATIVE }).start(() => {
      if (!cancelled) onDone();
    });
    return () => { cancelled = true; };
  }, [finishing, out, onDone]);

  const logoScale = logo.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1] });
  const wordY = word.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });
  const subY = sub.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });
  const tagY = tag.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        styles.root,
        { opacity: out.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) },
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Lewati intro"
        onPress={() => setFinishing(true)}
        style={styles.tap}>
        <View pointerEvents="none" style={styles.decor1} />
        <View pointerEvents="none" style={styles.decor2} />
        <View pointerEvents="none" style={styles.decor3} />

        <Animated.View style={[styles.tile, { opacity: logo, transform: [{ scale: logoScale }] }]}>
          <Image
            source={LOGO}
            style={styles.logo}
            contentFit="contain"
            accessibilityLabel="Logo Koperasi Desa Merah Putih"
          />
        </Animated.View>

        <Animated.View style={{ opacity: word, transform: [{ translateY: wordY }] }}>
          <Text style={styles.word}>KOPDESMART</Text>
        </Animated.View>

        <Animated.View style={[styles.subWrap, { opacity: sub, transform: [{ translateY: subY }] }]}>
          <View style={styles.accent} />
          <Text style={styles.sub}>Koperasi Desa • Gerai Sembako &amp; Kebutuhan Harian</Text>
        </Animated.View>

        <Animated.View style={{ opacity: tag, transform: [{ translateY: tagY }] }}>
          <Text style={styles.tag}>{'Bangun Ekonomi Desa,\nKokohkan Ekonomi Bangsa'}</Text>
        </Animated.View>

        <View pointerEvents="none" style={styles.dots}>
          {[1, 2, 3, 4].map((step) => (
            <View key={step} style={[styles.dot, stage === step && styles.dotActive]} />
          ))}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.bg,
    zIndex: 20,
    elevation: 20,
  },
  tap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  decor1: {
    position: 'absolute',
    top: -70,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#EFE9DD',
  },
  decor2: {
    position: 'absolute',
    bottom: -70,
    right: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#EFE9DD',
  },
  decor3: {
    position: 'absolute',
    top: 110,
    right: 42,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F1ECE2',
  },
  tile: {
    width: 112,
    height: 86,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(22, 58, 102, 0.10)',
    elevation: 3,
  },
  logo: {
    width: 94,
    height: 70,
  },
  word: {
    fontFamily: fonts.display,
    fontWeight: '700',
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: 2.4,
    color: colors.navy,
    marginTop: 16,
    textAlign: 'center',
  },
  subWrap: {
    alignItems: 'center',
    marginTop: 8,
  },
  accent: {
    width: 40,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.red,
  },
  sub: {
    fontFamily: fonts.body,
    fontWeight: '600',
    fontSize: 10.5,
    lineHeight: 15,
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
  },
  tag: {
    fontFamily: fonts.display,
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 28,
    color: colors.red,
    textAlign: 'center',
    marginTop: 14,
  },
  dots: {
    position: 'absolute',
    bottom: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DCD5C7',
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.red,
  },
});