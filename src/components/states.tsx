import { ActivityIndicator, StyleSheet, View } from 'react-native';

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
});