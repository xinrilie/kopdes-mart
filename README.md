# KopdesMart

![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000000?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-C8102E)

> **KopdesMart adalah konsep demo portofolio, bukan aplikasi resmi Kementerian Koperasi.**

Aplikasi katalog retail untuk koperasi desa/kelurahan: warga menjelajah sembako dan kebutuhan harian, menambah ke keranjang, lalu memilih **Ambil di Koperasi** atau **Antar ke Rumah**. Identitas visual mengikuti program Koperasi Desa/Kelurahan Merah Putih — merah `#C8102E`, navy `#163A66`, krem `#F6F2E9`, dan logo resmi Kopdes Merah Putih di `assets/brand/kopdes-merah-putih.png`.

![Preview Home KopdesMart](docs/previews/02-home.png)

## Fitur

- **Guest-first** — langsung ke Home tanpa login; keranjang & pesanan tersimpan lokal di perangkat.
- **Katalog 12 produk** — Sembako, Rumah Tangga, Perawatan Diri; 4 sembako inti berlabel **Pokok**.
- **Pencarian & filter** — search live debounce 300 ms, filter kategori/promo/favorit, sortir (Laris, Termurah, Termahal, Nama A–Z).
- **Keranjang lokal** — stepper qty dengan batas stok, hapus item, ringkasan subtotal/ongkir/total.
- **Dua fulfillment** — Ambil di Koperasi (gratis) atau Antar ke Rumah (Rp12.000, gratis ≥ Rp150.000).
- **Checkout simulasi** — login demo (email + sandi ≥ 6 karakter), alamat, pembayaran simulasi.
- **Pesanan** — kode `KM-YYMMDD-NNN`, timer status 4 tahap (Diproses → Dikemas → Dikirim/Siap diambil → Selesai).
- **Favorit** — wajib login, tersimpan per akun demo.
- **Splash sequensial** — 4 tahap animasi, tap untuk skip, menghormati reduced motion.
- **Responsif** — web/mobile 360×800 dan 390×844 sudah diverifikasi.

## Menjalankan

```bash
npm install
npm run web        # expo start --web  → http://localhost:8081
npm run android    # expo start --android
npm run typecheck  # tsc --noEmit
npm run lint       # expo lint
npx expo export --platform web   # build statis ke dist/
```

- Ekspor web mode `single` (SPA) — hosting statis perlu fallback rewrite semua rute ke `index.html`.
- Font web memakai Bahnschrift + Segoe UI; di HP jatuh ke font sistem setara (Android `sans-serif-condensed`/`sans-serif`, iOS `Helvetica Neue`).
- Ikon & splash native dibuat dari logo resmi di `assets/images/`.

## Rute

| Rute | Fungsi |
| --- | --- |
| `/` | Home (guest / akun), tab bottom |
| `/produk` | Katalog + filter + sortir, tab bottom |
| `/cart` | Keranjang, tab bottom |
| `/profile` | Profil, favorit, menu, tab bottom |
| `/product/[id]` | Detail produk |
| `/checkout` | Checkout Ambil/Antar |
| `/orders` | Pesanan Saya + timer status |
| `/address` | Alamat pengiriman |
| `/login` | Login / daftar demo |

## Alur aplikasi

1. **Splash sequensial** — logo → KOPDESMART → garis aksen + subline → tagline (±1,2–1,5 detik; tap untuk skip; reduced motion = fade).
2. **Home sebagai guest** — sapaan nama hanya muncul setelah login.
3. **Login lewat Profil** (atau saat menekan favorit) — setelah login, Home & Profil berubah ke state akun.
4. **Belanja** — Produk → Detail → Keranjang → Checkout → Pesanan.

Detail arsitektur & state model: [`docs/ARSITEKTUR.md`](docs/ARSITEKTUR.md).

## Struktur repo

```
src/
  app/              # rute Expo Router
    (app)/(tabs)/   # Home, Produk, Keranjang, Profil
    (app)/          # checkout, orders, address, product/[id]
    login.tsx
  components/       # brand, product-card, promo-carousel, splash, dll.
  data/products.ts  # katalog demo 12 produk
  lib/format.ts     # format Rupiah, persen promo
  store/app-store.tsx  # state lokal AsyncStorage (kopdesmart/state/v1)
  theme.ts          # token warna, font, layout
assets/
  brand/            # logo resmi Kopdes Merah Putih
  images/           # ikon & splash native
docs/
  design.figcraft   # dokumen desain FigCraft (14 frame)
  prototype.html    # prototipe HTML mandiri
  previews/         # screenshot tiap layar
  ARSITEKTUR.md
.github/workflows/ci.yml
```

## Status & keputusan produk

- **Backend:** belum ada backend nyata. Fase ini memakai store lokal AsyncStorage (`kopdesmart/state/v1`) dengan login demo dan pembayaran simulasi; rencana berikutnya Supabase.
- **Katalog:** 12 produk (4 per kategori), 4 sembako inti berlabel Pokok, promo harga coret pada Beras, Minyak, Mie, dan Deterjen Bubuk. Tanpa rating.
- **Fulfillment:** Ambil di Koperasi (gratis) atau Antar ke Rumah (Rp12.000, gratis ≥ Rp150.000).
- **Status pesanan:** 4 tahap berbasis timer 1/2/5 menit dari `created_at`.
- **Guest:** bebas menjelajah & keranjang lokal; login wajib untuk favorit dan checkout.

## Desain

Dokumen desain ada di [`docs/design.figcraft`](docs/design.figcraft) (14 frame hi-fi, 70 interaksi, flow "KopdesMart — Alur Utama") dan ekspor prototipe mandiri [`docs/prototype.html`](docs/prototype.html) yang bisa dibuka offline di browser.

| | | |
| --- | --- | --- |
| <img src="docs/previews/02-home.png" width="220" alt="Home" /><br />**Home** | <img src="docs/previews/03-produk.png" width="220" alt="Produk" /><br />**Produk** | <img src="docs/previews/04-detail.png" width="220" alt="Detail Produk" /><br />**Detail Produk** |
| <img src="docs/previews/05-keranjang.png" width="220" alt="Keranjang" /><br />**Keranjang** | <img src="docs/previews/06a-checkout-antar.png" width="220" alt="Checkout Antar" /><br />**Checkout — Antar** | <img src="docs/previews/07-pesanan.png" width="220" alt="Pesanan" /><br />**Pesanan Saya** |
| <img src="docs/previews/01-login.png" width="220" alt="Login" /><br />**Login** | <img src="docs/previews/08-profil.png" width="220" alt="Profil" /><br />**Profil** | <img src="docs/previews/00a-splash-logo.png" width="220" alt="Splash" /><br />**Splash — Logo** |

Semua preview ada di `docs/previews/` (00a–00d splash, 01 login, 02 home, 03 produk, 04 detail, 05 keranjang, 06a/06b checkout, 07 pesanan, 08 profil).

Catatan: `previews/02-home.png` sudah diperbarui dengan screenshot aplikasi terbaru; frame lain adalah hasil desain FigCraft awal.

## Identitas visual

- **Palet:** merah `#C8102E` (aksi, promo, aksen), navy `#163A66` (border, badge Pokok), krem `#F6F2E9` (latar), putih kartu, hijau `#1F7A4D` (sukses), amber `#F2B544` (diskon), `#1C1B17` (teks).
- **Tipografi:** Bahnschrift (papan, judul, harga, angka) + Segoe UI (teks UI).
- **Home:** `BrandMini` (logo kecil + wordmark), search, carousel promo gaya tiket dengan 3 warna slide (merah/navy/krem), 3 kartu kategori, grid Kebutuhan Pokok 2×2, Paling Laris.
- **Login:** papan hero dengan logo resmi, wordmark, subline, tagline.
- **Ilustrasi produk:** 12 ilustrasi vektor orisinal (label bersih tanpa merek).

## Disclaimer

KopdesMart adalah konsep demo portofolio. Bukan aplikasi resmi Kementerian Koperasi. Seluruh transaksi, pembayaran, dan akun bersifat simulasi; tidak ada data yang dikirim ke server.

## Lisensi

[MIT](LICENSE)
