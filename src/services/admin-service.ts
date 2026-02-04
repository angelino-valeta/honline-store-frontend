import api from '@/lib/api';
import { ApiResponse, PaginatedResponse, Product, Category, Order, User } from '@/types';

// ==================== Types ====================
export interface DashboardStats {
    overview: {
        totalUsers: number;
        totalProducts: number;
        totalCategories: number;
        totalOrders: number;
    };
    sales: {
        currentMonth: {
            totalOrders: number;
            totalRevenue: number;
            averageOrderValue: number;
        };
        lastMonth: {
            totalOrders: number;
            totalRevenue: number;
            averageOrderValue: number;
        };
        growth: number;
    };
    lowStockProducts: Array<{
        _id: string;
        name: string;
        sku: string;
        stock: { quantity: number; minStock: number };
    }>;
    recentOrders: Array<{
        _id: string;
        orderNumber: string;
        user: { name: string; email: string };
        total: number;
        status: string;
        createdAt: string;
    }>;
    topProducts: Array<{
        _id: string;
        name: string;
        sales: { total: number };
        rating: { average: number };
    }>;
}

export interface SalesReportData {
    salesData: Array<{
        _id: string;
        totalOrders: number;
        totalRevenue: number;
        averageOrderValue: number;
    }>;
    topProducts: Array<{
        _id: string;
        totalSold: number;
        totalRevenue: number;
        productName: string;
    }>;
    period: {
        start: string;
        end: string;
        groupBy: string;
    };
}

export interface ProductFormData {
    name: string;
    description: string;
    shortDescription?: string;
    price: number;
    originalPrice?: number;
    category: string;
    brand: string;
    sku: string;
    stock: {
        quantity: number;
        minStock?: number;
        trackStock?: boolean;
    };
    images: Array<{ url: string; alt?: string; isPrimary?: boolean }>;
    tags?: string[];
    isFeatured?: boolean;
    isActive?: boolean;
}

export interface CategoryFormData {
    name: string;
    description?: string;
    image?: string;
    parent?: string | null;
    isActive?: boolean;
    sortOrder?: number;
}

export interface UserFilters {
    page?: number;
    limit?: number;
    search?: string;
    role?: 'user' | 'admin';
    status?: 'active' | 'inactive';
}

export interface ProductFilters {
    page?: number;
    limit?: number;
    category?: string;
    brand?: string;
    search?: string;
    inStock?: boolean;
}

export interface OrderFilters {
    page?: number;
    limit?: number;
    status?: string;
    startDate?: string;
    endDate?: string;
}

// ==================== Admin Service ====================
export const adminService = {
    // ==================== Dashboard ====================
    async getDashboard(): Promise<DashboardStats> {
        const response = await api.get<ApiResponse<DashboardStats>>('/admin/dashboard');
        return response.data.data!;
    },

    async getSalesReport(params: {
        startDate?: string;
        endDate?: string;
        groupBy?: 'day' | 'week' | 'month';
    } = {}): Promise<SalesReportData> {
        const searchParams = new URLSearchParams();
        if (params.startDate) searchParams.append('startDate', params.startDate);
        if (params.endDate) searchParams.append('endDate', params.endDate);
        if (params.groupBy) searchParams.append('groupBy', params.groupBy);

        const response = await api.get<ApiResponse<SalesReportData>>(`/admin/sales-report?${searchParams}`);
        return response.data.data!;
    },

    // ==================== Products ====================
    async getProducts(filters: ProductFilters = {}): Promise<{
        products: Product[];
        pagination: { page: number; limit: number; total: number; pages: number };
    }> {
        const params = new URLSearchParams();
        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.category) params.append('category', filters.category);
        if (filters.brand) params.append('brand', filters.brand);
        if (filters.search) params.append('search', filters.search);
        if (filters.inStock) params.append('inStock', 'true');

        const response = await api.get<ApiResponse<{
            products: Product[];
            pagination: { page: number; limit: number; total: number; pages: number };
        }>>(`/products?${params}`);
        return response.data.data!;
    },

    async getProduct(id: string): Promise<{ product: Product }> {
        const response = await api.get<ApiResponse<{ product: Product }>>(`/products/${id}`);
        return response.data.data!;
    },

    async createProduct(data: ProductFormData): Promise<Product> {
        const response = await api.post<ApiResponse<{ product: Product }>>('/products', data);
        return response.data.data!.product;
    },

    async updateProduct(id: string, data: Partial<ProductFormData>): Promise<Product> {
        const response = await api.put<ApiResponse<{ product: Product }>>(`/products/${id}`, data);
        return response.data.data!.product;
    },

    async deleteProduct(id: string): Promise<void> {
        await api.delete(`/products/${id}`);
    },

    async getProductStats(): Promise<{
        totalProducts: number;
        outOfStock: number;
        lowStock: number;
        productsByCategory: Array<{ _id: string; count: number }>;
    }> {
        const response = await api.get<ApiResponse<{
            totalProducts: number;
            outOfStock: number;
            lowStock: number;
            productsByCategory: Array<{ _id: string; count: number }>;
        }>>('/admin/products/stats');
        return response.data.data!;
    },

    // ==================== Categories ====================
    async getCategories(): Promise<Category[]> {
        const response = await api.get<ApiResponse<{ categories: Category[] }>>('/categories');
        return response.data.data!.categories;
    },

    async createCategory(data: CategoryFormData): Promise<Category> {
        const response = await api.post<ApiResponse<{ category: Category }>>('/categories', data);
        return response.data.data!.category;
    },

    async updateCategory(id: string, data: Partial<CategoryFormData>): Promise<Category> {
        const response = await api.put<ApiResponse<{ category: Category }>>(`/categories/${id}`, data);
        return response.data.data!.category;
    },

    async deleteCategory(id: string): Promise<void> {
        await api.delete(`/categories/${id}`);
    },

    // ==================== Orders ====================
    async getOrders(filters: OrderFilters = {}): Promise<{
        orders: Order[];
        pagination: { page: number; limit: number; total: number; pages: number };
    }> {
        const params = new URLSearchParams();
        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.status) params.append('status', filters.status);

        const response = await api.get<ApiResponse<{
            orders: Order[];
            pagination: { page: number; limit: number; total: number; pages: number };
        }>>(`/orders?${params}`);
        return response.data.data!;
    },

    async getOrder(id: string): Promise<Order> {
        const response = await api.get<ApiResponse<{ order: Order }>>(`/orders/${id}`);
        return response.data.data!.order;
    },

    async updateOrderStatus(id: string, status: string, notes?: string): Promise<Order> {
        const response = await api.patch<ApiResponse<{ order: Order }>>(`/orders/${id}/status`, { status, notes });
        return response.data.data!.order;
    },

    // ==================== Users/Customers ====================
    async getUsers(filters: UserFilters = {}): Promise<{
        users: User[];
        pagination: { page: number; limit: number; total: number; pages: number };
    }> {
        const params = new URLSearchParams();
        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.search) params.append('search', filters.search);
        if (filters.role) params.append('role', filters.role);
        if (filters.status) params.append('status', filters.status);

        const response = await api.get<ApiResponse<{
            users: User[];
            pagination: { page: number; limit: number; total: number; pages: number };
        }>>(`/admin/users?${params}`);
        return response.data.data!;
    },

    async updateUser(id: string, data: { role?: 'user' | 'admin'; isActive?: boolean }): Promise<User> {
        const response = await api.patch<ApiResponse<{ user: User }>>(`/admin/users/${id}`, data);
        return response.data.data!.user;
    },
};

export default adminService;
