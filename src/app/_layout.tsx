import '@/global.css';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { SplashOverlay } from '@/components/splash';
import { AppProvider, useApp } from '@/store/app-store';
import { colors, layout } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const SPLASH_KEY = 'kopdesmart/splash/v1';

function Shell() {
  const { hydrated } = useApp();
  const [boot, setBoot] = useState<{ full: boolean } | null>(null);
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
    AsyncStorage.getItem(SPLASH_KEY)
      .then((seen) => setBoot({ full: !seen }))
      .catch(() => setBoot({ full: true }));
  }, []);

  const showSplash = boot !== null && (!splashDone || !hydrated);
  const finishSplash = useCallback(() => {
    if (boot?.full) AsyncStorage.setItem(SPLASH_KEY, '1').catch(() => undefined);
    setSplashDone(true);
  }, [boot?.full]);

  return (
    <>
      <StatusBar style="dark" />
      <View style={styles.page}>
        <View style={styles.app}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.bg },
            }}
          />
          {showSplash && boot ? <SplashOverlay full={boot.full} onDone={finishSplash} /> : null}
        </View>
      </View>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
  },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    backgroundColor: colors.bg,
    ...Platform.select({
      web: {
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: colors.line,
      },
      default: {},
    }),
  },
});