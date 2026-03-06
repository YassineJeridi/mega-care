import { create } from 'zustand';
import { type Medication } from '@shared/schema';

interface CartItem extends Medication {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Medication) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existing = state.items.find((i) => i.id === item.id);
    if (existing) {
      return { items: state.items.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i) };
    }
    return { items: [...state.items, { ...item, quantity: 1 }] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((i) => i.id !== id)
  })),
  clearCart: () => set({ items: [] }),
  total: () => {
    const items = get().items;
    return items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}));
