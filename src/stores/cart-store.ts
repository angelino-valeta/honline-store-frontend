import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import api from '@/lib/api';
import { Cart, CartItem, Product } from '@/types';
import { toast } from 'sonner';

interface CartState {
    cart: Cart | null;
    isLoading: boolean;
    isOpen: boolean;
    error: string | null;

    // Actions
    fetchCart: () => Promise<void>;
    addItem: (productId: string, quantity?: number, variant?: { name?: string; value?: string }) => Promise<void>;
    updateQuantity: (productId: string, quantity: number, variant?: { name?: string; value?: string }) => Promise<void>;
    removeItem: (productId: string, variant?: { name?: string; value?: string }) => Promise<void>;
    clearCart: () => Promise<void>;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;

    // Local cart for guests
    addItemLocal: (product: Product, quantity: number, variant?: { name?: string; value?: string }) => void;
    removeItemLocal: (productId: string) => void;
    clearLocalCart: () => void;
    getItemCount: () => number;
    getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            cart: null,
            isLoading: false,
            isOpen: false,
            error: null,

            fetchCart: async () => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.get<{ success: boolean; data: { cart: Cart } }>('/cart');
                    set({ cart: response.data.data.cart, isLoading: false });
                } catch {
                    set({ isLoading: false });
                }
            },

            addItem: async (productId: string, quantity = 1, variant) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.post<{ success: boolean; data: { cart: Cart } }>('/cart/add', {
                        productId,
                        quantity,
                        variant,
                    });
                    set({ cart: response.data.data.cart, isLoading: false });
                    toast.success('Produto adicionado ao carrinho!');
                    get().openCart();
                } catch (error: unknown) {
                    const message = error instanceof Error ? error.message : 'Erro ao adicionar ao carrinho';
                    set({ isLoading: false, error: message });
                    toast.error(message);
                }
            },

            updateQuantity: async (productId: string, quantity: number, variant) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.patch<{ success: boolean; data: { cart: Cart } }>(`/cart/item/${productId}`, {
                        quantity,
                        variant,
                    });
                    set({ cart: response.data.data.cart, isLoading: false });
                } catch (error: unknown) {
                    const message = error instanceof Error ? error.message : 'Erro ao atualizar quantidade';
                    set({ isLoading: false, error: message });
                    toast.error(message);
                }
            },

            removeItem: async (productId: string, variant) => {
                set({ isLoading: true, error: null });
                try {
                    await api.delete(`/cart/item/${productId}`, { data: { variant } });
                    await get().fetchCart();
                    toast.success('Produto removido do carrinho');
                } catch (error: unknown) {
                    const message = error instanceof Error ? error.message : 'Erro ao remover item';
                    set({ isLoading: false, error: message });
                    toast.error(message);
                }
            },

            clearCart: async () => {
                set({ isLoading: true, error: null });
                try {
                    await api.delete('/cart/clear');
                    set({ cart: null, isLoading: false });
                    toast.success('Carrinho limpo');
                } catch (error: unknown) {
                    const message = error instanceof Error ? error.message : 'Erro ao limpar carrinho';
                    set({ isLoading: false, error: message });
                    toast.error(message);
                }
            },

            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            // Local cart operations for guests
            addItemLocal: (product: Product, quantity: number, variant) => {
                const { cart } = get();
                const existingItem = cart?.items.find(
                    (item) => item.product._id === product._id && JSON.stringify(item.variant) === JSON.stringify(variant)
                );

                if (existingItem) {
                    const updatedItems = cart!.items.map((item) =>
                        item.product._id === product._id && JSON.stringify(item.variant) === JSON.stringify(variant)
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    );
                    set({
                        cart: {
                            ...cart!,
                            items: updatedItems,
                            totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
                            subtotal: updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
                        },
                    });
                } else {
                    const newItem: CartItem = {
                        _id: `local_${Date.now()}`,
                        product,
                        quantity,
                        variant,
                        price: product.price,
                        addedAt: new Date().toISOString(),
                    };
                    const updatedItems = [...(cart?.items || []), newItem];
                    set({
                        cart: {
                            _id: 'local',
                            user: 'guest',
                            items: updatedItems,
                            totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
                            subtotal: updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
                            lastModified: new Date().toISOString(),
                            isEmpty: false,
                        },
                    });
                }
                toast.success('Produto adicionado ao carrinho!');
                get().openCart();
            },

            removeItemLocal: (productId: string) => {
                const { cart } = get();
                if (!cart) return;

                const updatedItems = cart.items.filter((item) => item.product._id !== productId);
                set({
                    cart: {
                        ...cart,
                        items: updatedItems,
                        totalItems: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
                        subtotal: updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
                        isEmpty: updatedItems.length === 0,
                    },
                });
                toast.success('Produto removido do carrinho');
            },

            clearLocalCart: () => {
                set({ cart: null });
                toast.success('Carrinho limpo');
            },

            getItemCount: () => {
                const { cart } = get();
                return cart?.totalItems || 0;
            },

            getSubtotal: () => {
                const { cart } = get();
                return cart?.subtotal || 0;
            },
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ cart: state.cart }),
        }
    )
);
