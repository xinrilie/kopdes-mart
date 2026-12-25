export type Category = 'Sembako' | 'Rumah Tangga' | 'Perawatan Diri';

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  unit: string;
  stock: number;
  isStaple?: boolean;
  soldCount: number;
  emoji: string;
  summary: string;
};

export const categories: Category[] = ['Sembako', 'Rumah Tangga', 'Perawatan Diri'];

export const products: Product[] = [
  {
    id: 'beras-premium',
    name: 'Beras Premium 5 kg',
    category: 'Sembako',
    price: 69000,
    originalPrice: 79000,
    unit: 'Isi 5 kg',
    stock: 42,
    isStaple: true,
    soldCount: 320,
    emoji: '🍚',
    summary: 'Beras putih pulen untuk masakan harian keluarga.',
  },
  {
    id: 'minyak-goreng',
    name: 'Minyak Goreng 2 L',
    category: 'Sembako',
    price: 42000,
    originalPrice: 48000,
    unit: 'Isi 2 L',
    stock: 36,
    isStaple: true,
    soldCount: 280,
    emoji: '🧴',
    summary: 'Minyak goreng sawit jernih untuk kebutuhan dapur.',
  },
  {
    id: 'gula-pasir',
    name: 'Gula Pasir 1 kg',
    category: 'Sembako',
    price: 17500,
    unit: 'Isi 1 kg',
    stock: 60,
    isStaple: true,
    soldCount: 210,
    emoji: '🍬',
    summary: 'Gula pasir putih bersih, mudah larut.',
  },
  {
    id: 'mie-instan',
    name: 'Mie Instan Kemasan 10',
    category: 'Sembako',
    price: 32000,
    originalPrice: 36000,
    unit: 'Isi 10 bungkus',
    stock: 48,
    isStaple: true,
    soldCount: 190,
    emoji: '🍜',
    summary: 'Mie instan rasa gurih, praktis untuk stok rumah.',
  },
  {
    id: 'deterjen-bubuk',
    name: 'Deterjen Bubuk 800 g',
    category: 'Rumah Tangga',
    price: 21000,
    originalPrice: 26000,
    unit: 'Isi 800 g',
    stock: 30,
    soldCount: 120,
    emoji: '🧺',
    summary: 'Deterjen bubuk wangi untuk cucian harian.',
  },
  {
    id: 'sabun-cuci-piring',
    name: 'Sabun Cuci Piring 800 ml',
    category: 'Rumah Tangga',
    price: 15500,
    unit: 'Isi 800 ml',
    stock: 26,
    soldCount: 95,
    emoji: '🍽️',
    summary: 'Cairan pembersih lemak membandel di peralatan makan.',
  },
  {
    id: 'tisu-wajah',
    name: 'Tisu Wajah 250 Lembar',
    category: 'Rumah Tangga',
    price: 18000,
    unit: 'Isi 250 lembar',
    stock: 44,
    soldCount: 140,
    emoji: '🧻',
    summary: 'Tisu wajah lembut serbaguna.',
  },
  {
    id: 'pewangi-pakaian',
    name: 'Pewangi Pakaian 800 ml',
    category: 'Rumah Tangga',
    price: 19500,
    unit: 'Isi 800 ml',
    stock: 22,
    soldCount: 88,
    emoji: '🌸',
    summary: 'Pewangi pakaian wangi tahan lama.',
  },
  {
    id: 'sampo-antiketombe',
    name: 'Sampo Anti Ketombe 170 ml',
    category: 'Perawatan Diri',
    price: 24500,
    unit: 'Isi 170 ml',
    stock: 18,
    soldCount: 76,
    emoji: '🧴',
    summary: 'Sampo perawatan kulit kepala dan rambut berketombe.',
  },
  {
    id: 'sabun-mandi',
    name: 'Sabun Mandi Batang 3×85 g',
    category: 'Perawatan Diri',
    price: 14000,
    unit: 'Isi 3 × 85 g',
    stock: 32,
    soldCount: 110,
    emoji: '🧼',
    summary: 'Sabun mandi batang lembut untuk seluruh keluarga.',
  },
  {
    id: 'pasta-gigi',
    name: 'Pasta Gigi 190 g',
    category: 'Perawatan Diri',
    price: 13500,
    unit: 'Isi 190 g',
    stock: 28,
    soldCount: 132,
    emoji: '🪥',
    summary: 'Pasta gigi untuk gigi bersih dan napas segar.',
  },
  {
    id: 'lotion-pelembap',
    name: 'Lotion Pelembap 200 ml',
    category: 'Perawatan Diri',
    price: 27000,
    unit: 'Isi 200 ml',
    stock: 15,
    soldCount: 64,
    emoji: '🧴',
    summary: 'Lotion pelembap kulit untuk pemakaian harian.',
  },
];

export function findProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function productsByIds(ids: string[]): Product[] {
  return ids.flatMap((id) => {
    const product = findProduct(id);
    return product ? [product] : [];
  });
}