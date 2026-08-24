"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product, ProductVariant } from "./types";
import {
  authenticateLocalUser,
  registerLocalUser,
  toAccount,
  type LocalAccount,
  type LocalAuthResult,
  type LocalAuthUser,
  type LocalCredentials,
  type LocalRegistration,
} from "./auth";

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, variant, quantity = 1) => {
        const existing = get().items.find(
          (item) => item.product.id === product.id && item.variant.id === variant.id,
        );
        if (existing) {
          set({
            items: get().items.map((item) =>
              item.product.id === product.id && item.variant.id === variant.id
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
          });
        } else {
          set({
            items: [...get().items, { product, variant, quantity }],
          });
        }
        get().openCart();
      },
      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (item) => !(item.product.id === productId && item.variant.id === variantId),
          ),
        });
      },
      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId && item.variant.id === variantId
              ? { ...item, quantity }
              : item,
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.variant.price * item.quantity,
          0,
        ),
    }),
    {
      name: "fixcraft-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

interface AuthStore {
  users: LocalAuthUser[];
  currentUser: LocalAccount | null;
  register: (registration: LocalRegistration) => Promise<LocalAuthResult>;
  login: (credentials: LocalCredentials) => Promise<LocalAuthResult>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      register: async (registration) => {
        const result = await registerLocalUser(get().users, registration);
        if (result.ok) {
          set({
            users: [...get().users, result.user],
            currentUser: toAccount(result.user),
          });
        }
        return result;
      },
      login: async (credentials) => {
        const result = await authenticateLocalUser(get().users, credentials);
        if (result.ok) {
          set({ currentUser: toAccount(result.user) });
        }
        return result;
      },
      logout: () => set({ currentUser: null }),
    }),
    {
      name: "fixcraft-auth",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

interface ToastStore {
  message: string;
  isVisible: boolean;
  showToast: (message: string) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  message: "",
  isVisible: false,
  showToast: (message: string) => {
    set({ message, isVisible: true });
    setTimeout(() => set({ isVisible: false }), 3000);
  },
  hideToast: () => set({ isVisible: false }),
}));
