import { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { AppText } from '@/components/text';
import { colors, space } from '@/theme';

export function LoadingState({ label = 'Memuat katalog' }: { label?: string }) {
  return (
    <View style={styles.center} accessibilityLiveRegion="polite">
      <ActivityIndicator color={colors.red} />
      <AppText variant="label" tone="muted">
        {label}
      </AppText>
    </View>
  );
}

// Kerangka konten saat AsyncStorage belum selesai dihidrasi.
export function SkeletonList({ rows = 3, label = 'Memuat' }: { rows?: number; label?: string }) {
  const [pulse] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.45,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityLiveRegion="polite"
      style={styles.skeletonList}>
      {Array.from({ length: rows }, (_, index) => (
        <Animated.View key={index} style={[styles.skeletonCard, { opacity: pulse }]}>
          <View style={styles.skeletonThumb} />
          <View style={styles.skeletonBody}>
            <View style={[styles.skeletonBar, { width: '64%' }]} />
            <View style={[styles.skeletonBar, styles.skeletonBarThin, { width: '40%' }]} />
            <View style={[styles.skeletonBar, styles.skeletonBarThin, { width: '28%' }]} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

export function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.center}>
      <AppText variant="subtitle">{title}</AppText>
      <AppText variant="body" tone="muted" style={styles.centerText}>
        {body}
      </AppText>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" style={styles.action} />
      ) : null}
    </View>
  );
}

export function ErrorState({
  title = 'Ada yang tidak beres',
  body,
  onRetry,
}: {
  title?: string;
  body: string;
  onRetry: () => void;
}) {
  return (
    <View style={styles.center}>
      <AppText variant="subtitle">{title}</AppText>
      <AppText variant="body" tone="muted" style={styles.centerText}>
        {body}
      </AppText>
      <Button label="Coba lagi" onPress={onRetry} variant="secondary" style={styles.action} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    paddingVertical: space.xxl,
    paddingHorizontal: space.lg,
  },
  centerText: {
    textAlign: 'center',
    maxWidth: 300,
  },
  action: {
    marginTop: space.sm,
    minWidth: 170,
  },
  skeletonList: {
    gap: space.md,
  },
  skeletonCard: {
    flexDirection: 'row',
    gap: space.md,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  skeletonThumb: {
    width: 68,
    height: 68,
    borderRadius: 12,
    backgroundColor: colors.soft,
  },
  skeletonBody: {
    flex: 1,
    justifyContent: 'center',
    gap: 8,
  },
  skeletonBar: {
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.soft,
  },
  skeletonBarThin: {
    height: 10,
  },
});