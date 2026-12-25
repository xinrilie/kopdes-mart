import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { findProduct, type Product } from '@/data/products';
import { shippingFor, type Fulfillment } from '@/lib/format';

const STORAGE_KEY = 'kopdesmart/state/v1';

export type User = { name: string; email: string; address: string };

export type CartLine = { productId: string; qty: number };

export type OrderLine = {
  productId: string;
  name: string;
  price: number;
  qty: number;
  emoji: string;
};

export type Order = {
  id: string;
  code: string;
  createdAt: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  fulfillment: Fulfillment;
  address: string;
};

type State = {
  hydrated: boolean;
  user: User | null;
  cart: CartLine[];
  orders: Order[];
  favorites: string[];
};

type Action =
  | { type: 'hydrate'; payload: Pick<State, 'user' | 'cart' | 'orders' | 'favorites'> }
  | { type: 'login'; user: User; keepFavorites: boolean }
  | { type: 'logout' }
  | { type: 'address'; address: string }
  | { type: 'add'; productId: string; qty: number }
  | { type: 'setQty'; productId: string; qty: number }
  | { type: 'remove'; productId: string }
  | { type: 'toggleFavorite'; productId: string }
  | { type: 'order'; order: Order };

const initialState: State = {
  hydrated: false,
  user: null,
  cart: [],
  orders: [],
  favorites: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return { ...state, ...action.payload, hydrated: true };
    case 'login':
      return {
        ...state,
        user: action.user,
        favorites: action.keepFavorites ? state.favorites : [],
      };
    case 'logout':
      return { ...state, user: null, favorites: [] };
    case 'address':
      return state.user
        ? { ...state, user: { ...state.user, address: action.address } }
        : state;
    case 'add': {
      const stock = findProduct(action.productId)?.stock ?? 0;
      if (stock <= 0 || action.qty <= 0) return state;
      const existing = state.cart.find((line) => line.productId === action.productId);
      if (existing) {
        if (existing.qty >= stock) return state;
        const qty = Math.min(stock, existing.qty + action.qty);
        return {
          ...state,
          cart: state.cart.map((line) =>
            line.productId === action.productId ? { ...line, qty } : line,
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { productId: action.productId, qty: Math.min(stock, action.qty) }],
      };
    }
    case 'setQty': {
      if (action.qty <= 0) {
        return { ...state, cart: state.cart.filter((line) => line.productId !== action.productId) };
      }
      const stock = findProduct(action.productId)?.stock ?? 0;
      return {
        ...state,
        cart: state.cart.map((line) =>
          line.productId === action.productId
            ? { ...line, qty: Math.min(stock, action.qty) }
            : line,
        ),
      };
    }
    case 'remove':
      return {
        ...state,
        cart: state.cart.filter((line) => line.productId !== action.productId),
      };
    case 'toggleFavorite':
      return {
        ...state,
        favorites: state.favorites.includes(action.productId)
          ? state.favorites.filter((id) => id !== action.productId)
          : [...state.favorites, action.productId],
      };
    case 'order':
      return { ...state, orders: [action.order, ...state.orders], cart: [] };
    default:
      return state;
  }
}

type AppContextValue = State & {
  cartLines: (CartLine & { product: Product })[];
  cartCount: number;
  subtotal: number;
  login: (email: string, name?: string) => void;
  logout: () => void;
  setAddress: (address: string) => void;
  addToCart: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  placeOrder: (fulfillment: Fulfillment) => Order | null;
  getOrder: (id: string) => Order | undefined;
};

const AppContext = createContext<AppContextValue | null>(null);

function nameFromEmail(email: string) {
  const local = email.split('@')[0] ?? 'Pelanggan';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!alive) return;
        const saved = raw ? JSON.parse(raw) : null;
        dispatch({
          type: 'hydrate',
          payload: {
            user: saved?.user ?? null,
            cart: Array.isArray(saved?.cart) ? saved.cart : [],
            orders: Array.isArray(saved?.orders) ? saved.orders : [],
            favorites: Array.isArray(saved?.favorites) ? saved.favorites : [],
          },
        });
      })
      .catch(() => {
        if (!alive) return;
        dispatch({
          type: 'hydrate',
          payload: { user: null, cart: [], orders: [], favorites: [] },
        });
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        user: state.user,
        cart: state.cart,
        orders: state.orders,
        favorites: state.favorites,
      }),
    ).catch(() => undefined);
  }, [state.hydrated, state.user, state.cart, state.orders, state.favorites]);

  const cartLines = useMemo(
    () =>
      state.cart.flatMap((line) => {
        const product = findProduct(line.productId);
        return product ? [{ ...line, product }] : [];
      }),
    [state.cart],
  );

  const subtotal = cartLines.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  const login = useCallback(
    (email: string, name?: string) => {
      const cleanEmail = email.trim().toLowerCase();
      dispatch({
        type: 'login',
        user: {
          name: name?.trim() || nameFromEmail(cleanEmail),
          email: cleanEmail,
          address: state.user?.email === cleanEmail ? state.user.address : '',
        },
        keepFavorites: state.user?.email === cleanEmail,
      });
    },
    [state.user],
  );

  const placeOrder = useCallback(
    (fulfillment: Fulfillment) => {
      if (!state.user || cartLines.length === 0) return null;
      if (fulfillment === 'antar' && !state.user.address.trim()) return null;
      const createdAt = new Date().toISOString();
      const stamp = createdAt.slice(2, 10).replace(/-/g, '');
      const code = `KM-${stamp}-${Math.floor(100 + Math.random() * 900)}`;
      const shipping = shippingFor(subtotal, fulfillment);
      const order: Order = {
        id: code,
        code,
        createdAt,
        lines: cartLines.map((line) => ({
          productId: line.productId,
          name: line.product.name,
          price: line.product.price,
          qty: line.qty,
          emoji: line.product.emoji,
        })),
        subtotal,
        shipping,
        total: subtotal + shipping,
        fulfillment,
        address: fulfillment === 'antar' ? state.user.address : '',
      };
      dispatch({ type: 'order', order });
      return order;
    },
    [cartLines, state.user, subtotal],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      cartLines,
      cartCount: cartLines.reduce((sum, line) => sum + line.qty, 0),
      subtotal,
      login,
      logout: () => dispatch({ type: 'logout' }),
      setAddress: (address: string) => dispatch({ type: 'address', address }),
      addToCart: (productId: string, qty = 1) => dispatch({ type: 'add', productId, qty }),
      setQty: (productId: string, qty: number) => dispatch({ type: 'setQty', productId, qty }),
      removeFromCart: (productId: string) => dispatch({ type: 'remove', productId }),
      toggleFavorite: (productId: string) => dispatch({ type: 'toggleFavorite', productId }),
      placeOrder,
      getOrder: (id: string) => state.orders.find((order) => order.id === id),
    }),
    [state, cartLines, subtotal, login, placeOrder],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}