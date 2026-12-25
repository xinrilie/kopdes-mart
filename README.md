# KopdesMart — Konsep Demo Portofolio

> **KopdesMart adalah konsep demo portofolio, bukan aplikasi resmi Kementerian Koperasi.**

Aplikasi katalog retail untuk koperasi desa/kelurahan: warga menjelajah sembako dan kebutuhan harian, menambah ke keranjang, lalu memilih **Ambil di Koperasi** atau **Antar ke Rumah**. Identitas visual mengikuti program Koperasi Desa/Kelurahan Merah Putih — fasad gerai merah–putih, border biru tua, dan **logo resmi Kopdes Merah Putih** (diunduh dari direktori logo publik yang memuat logo simkopdes.go.id, berkas `assets/brand/kopdes-merah-putih.png`).

## Status

- **Fase desain (selesai):** 14 frame hi-fi di FigCraft — 5 storyboard splash (1 frame mulai kosong + 4 tahap animasi) + 9 layar utama.
- **Fase aplikasi (selesai, lokal):** aplikasi Expo Router di `src/` mengikuti desain ini — guest-first, katalog 12 produk, keranjang lokal, favorit (wajib login), checkout Ambil/Antar, pesanan dengan timer status 4 tahap, splash sequensial (tap skip, reduced motion), disclaimer demo.
- **Belum:** backend Supabase nyata. Fase ini memakai store lokal AsyncStorage (`kopdesmart/state/v1`) dengan login demo (email + kata sandi ≥ 6 karakter, tanpa verifikasi server) dan pembayaran simulasi.

## Menjalankan aplikasi (Expo)

```bash
npm install
npm run web        # expo start --web
npm run android    # expo start --android
npm run typecheck  # tsc --noEmit
npm run lint       # expo lint
npx expo export --platform web   # build statis ke dist/
```

- Rute: `/` (Home, guest), `/produk`, `/cart`, `/profile` (tab), `/product/[id]`, `/checkout`, `/orders`, `/address`, `/login`.
- Ikon & splash native dibuat dari logo resmi di `assets/images/`; logo di `assets/brand/kopdes-merah-putih.png`.
- Font web memakai Bahnschrift + Segoe UI (font sistem Windows); di HP jatuh ke font sistem setara (Android `sans-serif-condensed`/`sans-serif`, iOS `Helvetica Neue`).
- Ekspor web mode `single` (SPA) — hosting statis perlu fallback rewrite semua rute ke `index.html`.

## Alur aplikasi (runtime)

1. **Splash sequensial singkat:** logo resmi muncul → **KOPDESMART** menyusul → garis aksen + subline → tagline, satu per satu dengan animasi kontinu antar tahap (di storyboard prototipe total ±3 detik agar urutannya kebaca). Target runtime ±1,2–1,5 detik saat pertama/update besar; pembukaan berikutnya logo + wordmark statis ±0,6 detik; bisa di-tap untuk dilewati; reduced motion = fade sederhana. Data dimuat paralel.
2. **Langsung ke Home sebagai guest** — tampilan biasa tanpa label/banner tamu; keranjang tersimpan lokal di perangkat. Sapaan nama hanya muncul setelah login.
3. **Login lewat tab Profil** (atau saat menekan favorit/checkout). Setelah login, Home & Profil berubah ke state akun.
4. Frame Figma menampilkan **contoh state sudah login** (Siti Aminah) sebagai visual portofolio.

## File desain

- `design.figcraft` — dokumen FigCraft (14 frame 402×874, satu halaman "KopdesMart — Hi-fi", sudah tersambung prototipe: 70 interaksi + flow "KopdesMart — Alur Utama").
- `prototype.html` — ekspor prototipe HTML mandiri; buka langsung di browser (offline) untuk uji klik.
- `previews/` — screenshot tiap layar (frame `00 · Splash — Mulai` yang kosong tidak diekspor):

| Layar | Preview |
| --- | --- |
| 00a Splash — Logo | `previews/00a-splash-logo.png` |
| 00b Splash — Wordmark | `previews/00b-splash-wordmark.png` |
| 00c Splash — Subline | `previews/00c-splash-subline.png` |
| 00d Splash — Tagline | `previews/00d-splash-tagline.png` |
| 01 Login | `previews/01-login.png` |
| 02 Home | `previews/02-home.png` |
| 03 Produk | `previews/03-produk.png` |
| 04 Detail Produk | `previews/04-detail.png` |
| 05 Keranjang | `previews/05-keranjang.png` |
| 06a Checkout — Antar ke Rumah | `previews/06a-checkout-antar.png` |
| 06b Checkout — Ambil di Koperasi | `previews/06b-checkout-ambil.png` |
| 07 Pesanan Saya | `previews/07-pesanan.png` |
| 08 Profil | `previews/08-profil.png` |

## Prototipe — cara uji

- **Di FigCraft:** buka `design.figcraft`, lalu Present dari frame `00 · Splash — Mulai` (flow "KopdesMart — Alur Utama", link `figcraft://present/8774`). Splash berjalan otomatis, satu elemen masuk tiap tahap (±3 detik total):
  - `00 · Mulai` → `00a · Logo`: jeda 200 ms, Smart Animate 450 ms — tile putih + logo fade-in sambil membesar (92×69 → 104×78).
  - `00a` → `00b · Wordmark`: jeda 350 ms, Smart Animate 400 ms — **KOPDESMART** naik & fade-in.
  - `00b` → `00c · Subline`: jeda 300 ms, Smart Animate 400 ms — garis aksen melebar + subline menyusul.
  - `00c` → `00d · Tagline`: jeda 300 ms, Smart Animate 400 ms — tagline masuk terakhir.
  - `00d` → Home: jeda 250 ms, dissolve 250 ms.
  - Ketuk di mana saja di layar splash untuk skip langsung ke Home.
- **Di browser (offline):** buka `prototype.html` — hasil ekspor HTML FigCraft (13 layar + frame mulai, hotspot klik) ditambah skrip auto-advance mengikuti urutan splash yang sama + View Transitions API (crossfade halus antar layar); browser lama tanpa View Transitions tetap berfungsi (pindah instan).
- **Alur yang tersambung:**
  - Splash 00 → 00a → 00b → 00c → 00d → Home; klik = skip ke Home.
  - Tab bar Home ↔ Produk ↔ Keranjang ↔ Profil.
  - Home: kartu produk → Detail; search, chip kategori, "Lihat semua", carousel → Produk.
  - Produk: ikon keranjang → Keranjang; kartu produk → Detail.
  - Detail: Kembali → Produk; Keranjang → Keranjang; Beli Sekarang → Checkout Antar.
  - Keranjang: Kembali → Home; Checkout → Checkout Antar; rekomendasi → Detail.
  - Checkout Antar ⇄ Ambil; Buat Pesanan → Pesanan; Kembali → Keranjang.
  - Pesanan: Kembali → Profil; Pesan Lagi → Keranjang.
  - Profil: Keluar → Login; Pesanan Saya → Pesanan; favorit → Detail.
  - Login: Masuk → Profil (state akun); Kembali → Home.
- Catatan: frame Figma menampilkan contoh state sudah login; di implementasi aplikasi nanti, aplikasi dibuka sebagai guest di Home dan login lewat Profil. Daftar, Lupa sandi, filter, dan sortir belum punya layar terpisah di prototipe.

## Identitas & Sistem Visual — "Fasad Gerai Kopdes Digital"

- **Splash (5 frame, animasi Smart Animate):** logo resmi Kopdes Merah Putih polos di tile putih (tanpa atap tambahan — logo resmi sendiri sudah berbentuk rumah). Semua frame memakai set layer bernama sama: `00 · Mulai` kosong (semua elemen opasitas 0, tile 92×69), lalu tile + bayangan masuk ke posisi akhir (104×78, tidak bergerak lagi), **KOPDESMART** naik & fade-in, garis aksen melebar + subline menyusul, tagline masuk terakhir; indikator tahap 4 langkah bermorph di bawah (22/6 px).
- **Login (papan hero 172 px):** atap navy, panel merah `#C8102E` dengan logo resmi di slot putih + pemisah tipis, judul **KOPDESMART**, subline *"Koperasi Desa • Gerai Sembako & Kebutuhan Harian"*, dan pita putih bertagline *"Bangun Ekonomi Desa, Kokohkan Ekonomi Bangsa"*. Tanpa tombol tamu — pengguna sudah masuk sebagai guest dari Home; ada tombol kembali dan tautan "Belum punya akun? Daftar".
- **Home (fasad ramping 100 px, ±11% layar):** roof navy/merah tipis, logo resmi + **KOPDESMART** + subline di panel merah, dan strip putih berisi info fungsional *"Buka 07.00–20.00 • Ambil di Koperasi • Antar ke Rumah"*. Tagline panjang tidak diulang di Home.
- **Brand mini:** Produk & Profil memakai logo kecil (34×26) + wordmark navy di header. Detail, Keranjang, Checkout, dan Pesanan fokus pada tugas tanpa papan.
- **Carousel promo:** gradien merah dengan motif roofline halus di belakang ilustrasi produk.
- **Palet:** merah `#C8102E` (aksi, promo, aksen), navy `#163A66` (border, badge Pokok), krem `#F6F2E9` (latar), putih kartu, hijau `#1F7A4D` (stok tersedia/ongkir gratis/buka), amber `#F2B544` (diskon), `#1C1B17` (teks utama).
- **Tipografi:** Bahnschrift (papan, judul, harga, angka) + Segoe UI (teks UI).
- **Ilustrasi produk:** 12 ilustrasi vektor orisinal (label bersih tanpa merek) untuk katalog demo.
- **Komponen kunci:** kartu produk dengan badge **Pokok** / **-x%**, harga coret, tombol `+ Keranjang`; stepper qty; pill status; kartu pilihan pengiriman; stepper 4 tahap pesanan; tile favorit.

## Ringkasan Keputusan Produk

- **Backend:** Supabase (Android-first). Tamu bebas menjelajah dan keranjang lokal; wajib login saat checkout dan favorit.
- **Katalog:** 12 produk (Sembako, Rumah Tangga, Perawatan Diri — 4 masing-masing). 4 sembako inti berlabel `is_staple` (Pokok): Beras Premium 5 kg Rp69.000, Gula Pasir 1 kg Rp17.500, Minyak Goreng 2 L Rp42.000, Mie Instan Kemasan 10 Rp32.000. Promo harga coret pada Beras, Minyak, Mie, dan Deterjen Bubuk 800 g. Tanpa rating; `sold_count` internal untuk urutan Laris.
- **Fulfillment:** Ambil di Koperasi (gratis) atau Antar ke Rumah (Rp12.000, gratis ≥ Rp150.000, alamat dari `profiles`). Dua kartu pilihan di Checkout.
- **Status pesanan:** 4 tahap berbasis timer 1/2/5 menit dari `created_at` — Diproses → Dikemas → Dikirim/*Siap diambil* → Selesai.
- **RPC:** `create_order()` (harga & ongkir dihitung server, cek/kurangi stok, snapshot item & alamat, kosongkan keranjang, balas JSON order) dan `sync_cart()` (merge keranjang tamu ke server sekali saat login, dibatasi stok).
- **Peta layar:** Splash → Home (search → carousel promo → Kebutuhan Pokok → chip kategori → Paling Laris), Produk (search live debounce 300 ms, filter Semua/Sembako/Rumah Tangga/Perawatan Diri/Promo/Favorit, sortir), Detail, Keranjang, Checkout (2 state), Pesanan, Profil (favorit + menu + disclaimer; pintu masuk login bagi guest).