export const SHIPPING = 12000;
export const FREE_SHIPPING_MIN = 150000;

export type Fulfillment = 'ambil' | 'antar';

export function formatRupiah(value: number) {
  return 'Rp' + new Intl.NumberFormat('id-ID').format(value);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

export function formatTime(iso: string) {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export function shippingFor(subtotal: number, fulfillment: Fulfillment) {
  if (fulfillment === 'ambil') return 0;
  return subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING;
}

export function promoPercent(price: number, original?: number) {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

// Timer demo 4 tahap: 1 / 2 / 5 menit dari created_at (total 8 menit).
export const ORDER_STAGE_MINUTES = [1, 3, 8] as const;

export type OrderProgress = {
  index: number;
  label: string;
  steps: string[];
  nextInMinutes: number | null;
};

export function orderProgress(
  createdAt: string,
  fulfillment: Fulfillment,
  now: number,
): OrderProgress {
  const minutes = Math.max(0, (now - new Date(createdAt).getTime()) / 60000);
  const steps = [
    'Diproses',
    'Dikemas',
    fulfillment === 'ambil' ? 'Siap diambil' : 'Dikirim',
    'Selesai',
  ];
  let index = 0;
  while (index < ORDER_STAGE_MINUTES.length && minutes >= ORDER_STAGE_MINUTES[index]) {
    index += 1;
  }
  const nextThreshold: number | null = ORDER_STAGE_MINUTES[index] ?? null;
  return {
    index,
    label: steps[index],
    steps,
    nextInMinutes: nextThreshold === null ? null : Math.max(1, Math.ceil(nextThreshold - minutes)),
  };
}