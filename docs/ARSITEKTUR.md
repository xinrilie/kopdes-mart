# Arsitektur KopdesMart

## Ringkasan

Aplikasi **Expo Router + TypeScript** dengan store lokal berbasis React Context + `useReducer`, dipersist ke **AsyncStorage** (`kopdesmart/state/v1`). Tidak ada backend pada fase ini.

```mermaid
flowchart TD
    Splash[Splash 4 tahap] --> Home
    Home -->|search / promo / kategori| Produk
    Home --> Detail
    Produk --> Detail
    Detail -->|tambah ke keranjang| Cart
    Cart -->|checkout| Checkout
    Checkout -->|pilih Ambil / Antar| Order[Pesanan]
    Home --> Profil
    Cart --> Profil
    Profil -->|login demo| Auth[Login]
    Auth --> Profil
```

## State lokal

```ts
type State = {
  hydrated: boolean;
  user: User | null;
  cart: CartLine[];
  orders: Order[];
  favorites: string[];
  address?: string;
};
```

| Bagian | Disimpan di | Keterangan |
| --- | --- | --- |
| User | `kopdesmart/state/v1` | Login demo: email + sandi ≥ 6 karakter, tanpa verifikasi server |
| Keranjang | `kopdesmart/state/v1` | `CartLine { productId, qty }`, dibatasi stok produk |
| Favorit | `kopdesmart/state/v1` | Wajib login |
| Pesanan | `kopdesmart/state/v1` | Kode `KM-YYMMDD-NNN`, status 4 tahap timer 1/2/5 menit |
| Katalog | `src/data/products.ts` | 12 produk statis |

## Aturan bisnis

- **Guest-first:** boleh menjelajah, menambah keranjang, dan checkout simulasi; favorit butuh login.
- **Fulfillment:** Ambil di Koperasi = Rp0; Antar ke Rumah = Rp12.000; gratis jika subtotal ≥ Rp150.000.
- **Status pesanan:** `Diproses → Dikemas → Dikirim/Siap diambil → Selesai`, dihitung dari `createdAt`.
- **Promo:** harga coret + persen dari `originalPrice`; tombol `+` di kartu produk untuk quick add.

## Struktur kode

| Path | Peran |
| --- | --- |
| `src/app/` | Rute file-based Expo Router (tab & stack) |
| `src/components/` | Komponen UI bersama (brand, header, product-card, promo-carousel, sheet, splash, dll.) |
| `src/store/app-store.tsx` | Provider, reducer, persistensi AsyncStorage |
| `src/data/products.ts` | Katalog demo + helper pencarian |
| `src/lib/format.ts` | Format Rupiah, persen diskon |
| `src/theme.ts` | Token warna, font, spacing, layout |

## Verifikasi

- `npm run typecheck` — TypeScript strict
- `npm run lint` — ESLint Expo (0 warning/error)
- `npx expo export --platform web` — build statis
- Uji manual/Playwright 390×844 & 360×800: guest-first, Produk, Detail, Login, Checkout, Pesanan, Promo, Profil.
