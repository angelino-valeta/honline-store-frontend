import api from '@/lib/api';
import { Product, PaginatedResponse, ApiResponse, Category } from '@/types';

export interface ProductFilters {
    page?: number;
    limit?: number;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    inStock?: boolean;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export interface ProductListResponse {
    products: Product[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export const productService = {
    /**
     * Get all products with filters
     */
    async getProducts(filters: ProductFilters = {}): Promise<ProductListResponse> {
        const params = new URLSearchParams();

        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.category) params.append('category', filters.category);
        if (filters.brand) params.append('brand', filters.brand);
        if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
        if (filters.minRating) params.append('minRating', filters.minRating.toString());
        if (filters.inStock !== undefined) params.append('inStock', filters.inStock.toString());
        if (filters.search) params.append('search', filters.search);
        if (filters.sortBy) params.append('sortBy', filters.sortBy);
        if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

        const response = await api.get<PaginatedResponse<Product>>(`/products?${params.toString()}`);
        return {
            products: response.data.data,
            pagination: response.data.pagination,
        };
    },

    /**
     * Get a single product by ID or slug
     */
    async getProduct(idOrSlug: string): Promise<Product> {
        const response = await api.get<ApiResponse<{ product: Product }>>(`/products/${idOrSlug}`);
        return response.data.data!.product;
    },

    /**
     * Get featured products
     */
    async getFeaturedProducts(limit = 8): Promise<Product[]> {
        const response = await api.get<ApiResponse<{ products: Product[] }>>(`/products/featured?limit=${limit}`);
        return response.data.data!.products;
    },

    /**
     * Get bestseller products
     */
    async getBestsellers(limit = 8): Promise<Product[]> {
        const response = await api.get<ApiResponse<{ products: Product[] }>>(`/products/bestsellers?limit=${limit}`);
        return response.data.data!.products;
    },

    /**
     * Get recent products
     */
    async getRecentProducts(limit = 8): Promise<Product[]> {
        const response = await api.get<ApiResponse<{ products: Product[] }>>(`/products/recent?limit=${limit}`);
        return response.data.data!.products;
    },

    /**
     * Search products
     */
    async searchProducts(query: string, limit = 10): Promise<Product[]> {
        const response = await api.get<ApiResponse<{ products: Product[] }>>(
            `/products/search?q=${encodeURIComponent(query)}&limit=${limit}`
        );
        return response.data.data!.products;
    },

    /**
     * Get search suggestions
     */
    async getSuggestions(query: string, limit = 5): Promise<string[]> {
        const response = await api.get<ApiResponse<{ suggestions: string[] }>>(
            `/products/suggestions?q=${encodeURIComponent(query)}&limit=${limit}`
        );
        return response.data.data!.suggestions;
    },

    /**
     * Get products by category
     */
    async getProductsByCategory(categoryId: string, filters: ProductFilters = {}): Promise<ProductListResponse> {
        return this.getProducts({ ...filters, category: categoryId });
    },
};

export default productService;
