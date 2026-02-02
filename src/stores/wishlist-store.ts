import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { wishlistService } from '@/services/wishlist-service';
import { Wishlist, WishlistItem, Product } from '@/types';
import { toast } from 'sonner';

interface WishlistState {
    wishlist: Wishlist | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    fetchWishlist: () => Promise<void>;
    addItem: (productId: string, notes?: string) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    moveToCart: (productId: string, quantity?: number) => Promise<void>;
    clearWishlist: () => Promise<void>;
    isInWishlist: (productId: string) => boolean;

    // Local methods for guests
    addItemLocal: (product: Product) => void;
    removeItemLocal: (productId: string) => void;
    clearLocalWishlist: () => void;
    getItemCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            wishlist: null,
            isLoading: false,
            error: null,

            fetchWishlist: async () => {
                set({ isLoading: true });
                try {
                    const wishlist = await wishlistService.getWishlist();
                    set({ wishlist, isLoading: false, error: null });
                } catch (error) {
                    set({ isLoading: false, error: 'Failed to load wishlist' });
                }
            },

            addItem: async (productId: string, notes?: string) => {
                set({ isLoading: true });
                try {
                    await wishlistService.addToWishlist(productId, notes);
                    await get().fetchWishlist();
                    toast.success('Produto adicionado à lista de desejos');
                } catch (error) {
                    set({ isLoading: false });
                    toast.error('Erro ao adicionar à lista de desejos');
                    throw error;
                }
            },

            removeItem: async (productId: string) => {
                set({ isLoading: true });
                try {
                    await wishlistService.removeFromWishlist(productId);
                    await get().fetchWishlist();
                    toast.success('Produto removido da lista de desejos');
                } catch (error) {
                    set({ isLoading: false });
                    toast.error('Erro ao remover da lista de desejos');
                    throw error;
                }
            },

            moveToCart: async (productId: string, quantity = 1) => {
                set({ isLoading: true });
                try {
                    await wishlistService.moveToCart(productId, quantity);
                    await get().fetchWishlist();
                    toast.success('Produto movido para o carrinho');
                } catch (error) {
                    set({ isLoading: false });
                    toast.error('Erro ao mover para o carrinho');
                    throw error;
                }
            },

            clearWishlist: async () => {
                set({ isLoading: true });
                try {
                    await wishlistService.clearWishlist();
                    set({ wishlist: null, isLoading: false });
                    toast.success('Lista de desejos limpa');
                } catch (error) {
                    set({ isLoading: false });
                    toast.error('Erro ao limpar lista de desejos');
                    throw error;
                }
            },

            isInWishlist: (productId: string) => {
                const { wishlist } = get();
                if (!wishlist) return false;
                return wishlist.items.some(item => item.product._id === productId);
            },

            // Local wishlist for guests
            addItemLocal: (product: Product) => {
                const { wishlist } = get();
                const newItem: WishlistItem = {
                    _id: product._id,
                    product,
                    addedAt: new Date().toISOString(),
                };

                if (!wishlist) {
                    set({
                        wishlist: {
                            _id: 'local',
                            user: 'guest',
                            items: [newItem],
                            totalItems: 1,
                            lastModified: new Date().toISOString(),
                            isEmpty: false,
                        },
                    });
                } else {
                    const exists = wishlist.items.some(item => item.product._id === product._id);
                    if (!exists) {
                        set({
                            wishlist: {
                                ...wishlist,
                                items: [...wishlist.items, newItem],
                                totalItems: wishlist.items.length + 1,
                                lastModified: new Date().toISOString(),
                                isEmpty: false,
                            },
                        });
                    }
                }
                toast.success('Produto adicionado à lista de desejos');
            },

            removeItemLocal: (productId: string) => {
                const { wishlist } = get();
                if (!wishlist) return;

                const items = wishlist.items.filter(item => item.product._id !== productId);
                set({
                    wishlist: {
                        ...wishlist,
                        items,
                        totalItems: items.length,
                        isEmpty: items.length === 0,
                    },
                });
                toast.success('Produto removido da lista de desejos');
            },

            clearLocalWishlist: () => {
                set({ wishlist: null });
            },

            getItemCount: () => {
                const { wishlist } = get();
                return wishlist?.items.length || 0;
            },
        }),
        {
            name: 'wishlist-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                wishlist: state.wishlist,
            }),
        }
    )
);
