import api from '@/lib/api';
import { Wishlist, WishlistItem, ApiResponse, Product } from '@/types';

export const wishlistService = {
    /**
     * Get user's wishlist
     */
    async getWishlist(): Promise<Wishlist> {
        const response = await api.get<ApiResponse<{ wishlist: Wishlist }>>('/wishlist');
        return response.data.data!.wishlist;
    },

    /**
     * Add product to wishlist
     */
    async addToWishlist(productId: string, notes?: string): Promise<WishlistItem> {
        const response = await api.post<ApiResponse<{ item: WishlistItem }>>(
            `/wishlist/add/${productId}`,
            notes ? { notes } : {}
        );
        return response.data.data!.item;
    },

    /**
     * Remove product from wishlist
     */
    async removeFromWishlist(productId: string): Promise<void> {
        await api.delete(`/wishlist/remove/${productId}`);
    },

    /**
     * Check if product is in wishlist
     */
    async isInWishlist(productId: string): Promise<boolean> {
        const response = await api.get<ApiResponse<{ inWishlist: boolean }>>(`/wishlist/check/${productId}`);
        return response.data.data!.inWishlist;
    },

    /**
     * Move item to cart
     */
    async moveToCart(productId: string, quantity = 1): Promise<void> {
        await api.post(`/wishlist/move-to-cart/${productId}`, { quantity });
    },

    /**
     * Clear entire wishlist
     */
    async clearWishlist(): Promise<void> {
        await api.delete('/wishlist/clear');
    },

    /**
     * Get available products from wishlist (in stock)
     */
    async getAvailableItems(): Promise<Product[]> {
        const response = await api.get<ApiResponse<{ products: Product[] }>>('/wishlist/available');
        return response.data.data!.products;
    },
};

export default wishlistService;
