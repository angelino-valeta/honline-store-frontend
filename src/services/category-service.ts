import api from '@/lib/api';
import { Category, ApiResponse } from '@/types';

export const categoryService = {
    /**
     * Get all categories
     */
    async getCategories(options: { tree?: boolean; parent?: string; active?: boolean } = {}): Promise<Category[]> {
        const params = new URLSearchParams();
        if (options.tree) params.append('tree', 'true');
        if (options.parent) params.append('parent', options.parent);
        if (options.active !== undefined) params.append('active', options.active.toString());

        const response = await api.get<ApiResponse<{ categories: Category[] }>>(`/categories?${params.toString()}`);
        return response.data.data!.categories;
    },

    /**
     * Get a single category by ID or slug
     */
    async getCategory(idOrSlug: string): Promise<Category> {
        const response = await api.get<ApiResponse<{ category: Category }>>(`/categories/${idOrSlug}`);
        return response.data.data!.category;
    },

    /**
     * Get main (root) categories
     */
    async getMainCategories(): Promise<Category[]> {
        const response = await api.get<ApiResponse<{ categories: Category[] }>>('/categories/main');
        return response.data.data!.categories;
    },

    /**
     * Get subcategories of a category
     */
    async getSubcategories(categoryId: string): Promise<Category[]> {
        const response = await api.get<ApiResponse<{ categories: Category[] }>>(`/categories/${categoryId}/subcategories`);
        return response.data.data!.categories;
    },
};

export default categoryService;
