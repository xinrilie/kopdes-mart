import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Header } from '@/components/header';
import { Divider, Screen } from '@/components/layout';
import { EmptyState, LoadingState } from '@/components/states';
import { AppText } from '@/components/text';
import { formatDate, formatRupiah, formatTime, orderProgress } from '@/lib/format';
import { useApp, type Order } from '@/store/app-store';
import { colors, radius, space } from '@/theme';

export default function OrdersScreen() {
  const router = useRouter();
  const { hydrated, orders, addToCart } = useApp();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  const reorder = (order: Order) => {
    order.lines.forEach((line) => addToCart(line.productId, line.qty));
    router.navigate('/cart');
  };

  return (
    <Screen>
      <Header title="Pesanan" />

      {!hydrated ? (
        <View style={styles.stateBox}>
          <LoadingState label="Memuat pesanan" />
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.stateBox}>
          <EmptyState
            title="Belum ada pesanan"
            body="Pesanan yang kamu buat akan muncul di sini lengkap dengan statusnya."
            actionLabel="Mulai belanja"
            onAction={() => router.replace('/')}
          />
        </View>
      ) : (
        <>
          <AppText variant="display" style={styles.title}>
            Pesanan Saya
          </AppText>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} now={now} onReorder={() => reorder(order)} />
          ))}
        </>
      )}
    </Screen>
  );
}

function OrderCard({
  order,
  now,
  onReorder,
}: {
  order: Order;
  now: number;
  onReorder: () => void;
}) {
  const progress = orderProgress(order.createdAt, order.fulfillment, now);
  const finished = progress.index === 3;
  const methodLabel = order.fulfillment === 'ambil' ? 'Ambil di Koperasi' : 'Antar ke Rumah';

  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardTopText}>
          <AppText variant="strong" style={styles.code}>
            {order.code}
          </AppText>
          <AppText variant="caption" tone="muted">
            {formatDate(order.createdAt)} · {formatTime(order.createdAt)} WIB
          </AppText>
        </View>
        <View style={[styles.pill, finished ? styles.pillDone : styles.pillActive]}>
          <AppText variant="caption" style={[styles.pillText, finished ? styles.pillTextDone : styles.pillTextActive]}>
            {progress.label}
          </AppText>
        </View>
      </View>

      <View style={styles.stepper}>
        {progress.steps.map((step, index) => {
          const done = finished || index < progress.index;
          const active = !finished && index === progress.index;
          const reached = done || active;
          return (
            <View key={step} style={styles.step}>
              <View style={styles.stepTop}>
                <View style={[styles.connector, index > 0 && index <= progress.index && styles.connectorOn]} />
                <View style={[styles.dot, done && styles.dotDone, active && styles.dotActive]}>
                  {done ? (
                    <Ionicons name="checkmark" size={12} color={colors.white} />
                  ) : (
                    <AppText style={[styles.dotNum, active && styles.dotNumActive]}>{index + 1}</AppText>
                  )}
                </View>
                <View style={[styles.connector, index < progress.steps.length - 1 && index < progress.index && styles.connectorOn]} />
              </View>
              <AppText
                variant="caption"
                numberOfLines={1}
                style={[styles.stepLabel, reached && styles.stepLabelOn]}>
                {step}
              </AppText>
            </View>
          );
        })}
      </View>

      <AppText variant="caption" tone="muted" style={styles.statusNote}>
        {finished
          ? 'Pesanan selesai. Terima kasih sudah belanja di koperasi desa.'
          : `Tahap berikutnya: ${progress.steps[progress.index + 1]} ± ${progress.nextInMinutes} mnt lagi · status diperbarui otomatis (demo dipercepat).`}
      </AppText>

      <Divider />

      <View style={styles.meta}>
        <AppText variant="body" tone="muted">
          {methodLabel}
        </AppText>
        <AppText variant="body" tone="muted">
          {order.shipping === 0 ? 'Gratis' : formatRupiah(order.shipping)}
        </AppText>
      </View>
      {order.fulfillment === 'antar' && order.address ? (
        <AppText variant="caption" tone="muted">
          Alamat: {order.address}
        </AppText>
      ) : null}

      <View style={styles.lines}>
        {order.lines.map((line) => (
          <View key={line.productId} style={styles.line}>
            <AppText variant="body" tone="muted" style={styles.lineName} numberOfLines={2}>
              {line.qty} × {line.name}
            </AppText>
            <AppText variant="body">{formatRupiah(line.price * line.qty)}</AppText>
          </View>
        ))}
      </View>

      <Divider />

      <View style={styles.totals}>
        <View style={styles.row}>
          <AppText variant="body" tone="muted">
            Subtotal
          </AppText>
          <AppText variant="body">{formatRupiah(order.subtotal)}</AppText>
        </View>
        <View style={styles.row}>
          <AppText variant="body" tone="muted">
            Ongkir
          </AppText>
          <AppText variant="body">
            {order.shipping === 0 ? 'Gratis' : formatRupiah(order.shipping)}
          </AppText>
        </View>
        <View style={styles.row}>
          <AppText variant="strong">Total</AppText>
          <AppText variant="strong">{formatRupiah(order.total)}</AppText>
        </View>
      </View>

      <Button label="Pesan Lagi" variant="secondary" onPress={onReorder} style={styles.reorder} />
    </View>
  );
}

const styles = StyleSheet.create({
  stateBox: {
    minHeight: 380,
  },
  title: {
    fontSize: 25,
    lineHeight: 31,
  },
  card: {
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    gap: 10,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: space.md,
  },
  cardTopText: {
    flex: 1,
    gap: 1,
  },
  code: {
    fontSize: 15,
  },
  pill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  pillActive: {
    backgroundColor: colors.redSoft,
  },
  pillDone: {
    backgroundColor: colors.greenSoft,
  },
  pillText: {
    fontWeight: '700',
  },
  pillTextActive: {
    color: colors.red,
  },
  pillTextDone: {
    color: colors.green,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 2,
  },
  step: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  stepTop: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  connector: {
    flex: 1,
    height: 2,
    backgroundColor: colors.line,
  },
  connectorOn: {
    backgroundColor: colors.green,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  dotActive: {
    backgroundColor: colors.red,
    borderColor: colors.red,
  },
  dotNum: {
    fontFamily: 'Bahnschrift',
    fontWeight: '700',
    fontSize: 11,
    color: colors.muted,
  },
  dotNumActive: {
    color: colors.white,
  },
  stepLabel: {
    fontSize: 9.5,
    lineHeight: 13,
    color: colors.muted,
    textAlign: 'center',
  },
  stepLabelOn: {
    color: colors.ink,
    fontWeight: '700',
  },
  statusNote: {
    marginTop: -2,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  lines: {
    gap: 6,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  lineName: {
    flex: 1,
  },
  totals: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.lg,
  },
  reorder: {
    marginTop: 2,
  },
});