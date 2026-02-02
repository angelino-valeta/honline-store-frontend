import api from '@/lib/api';
import { Order, ApiResponse, PaginatedResponse, ShippingAddress, BillingAddress, PaymentMethod } from '@/types';

export interface CreateOrderData {
    items?: Array<{
        product: string;
        quantity: number;
        variant?: { [key: string]: string };
    }>;
    shippingAddress: ShippingAddress;
    billingAddress?: BillingAddress;
    paymentMethod: PaymentMethod;
    paymentDetails?: {
        cardToken?: string;
        phone?: string;
    };
    notes?: string;
    couponCode?: string;
}

export interface OrderFilters {
    page?: number;
    limit?: number;
    status?: string;
}

export interface OrderListResponse {
    orders: Order[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export const orderService = {
    /**
     * Create a new order
     */
    async createOrder(data: CreateOrderData): Promise<Order> {
        const response = await api.post<ApiResponse<{ order: Order }>>('/orders', data);
        return response.data.data!.order;
    },

    /**
     * Get user's orders
     */
    async getMyOrders(filters: OrderFilters = {}): Promise<OrderListResponse> {
        const params = new URLSearchParams();
        if (filters.page) params.append('page', filters.page.toString());
        if (filters.limit) params.append('limit', filters.limit.toString());
        if (filters.status) params.append('status', filters.status);

        const response = await api.get<PaginatedResponse<Order>>(`/orders/my-orders?${params.toString()}`);
        return {
            orders: response.data.data,
            pagination: response.data.pagination,
        };
    },

    /**
     * Get a single order by ID
     */
    async getOrder(orderId: string): Promise<Order> {
        const response = await api.get<ApiResponse<{ order: Order }>>(`/orders/${orderId}`);
        return response.data.data!.order;
    },

    /**
     * Cancel an order
     */
    async cancelOrder(orderId: string, reason: string): Promise<Order> {
        const response = await api.patch<ApiResponse<{ order: Order }>>(`/orders/${orderId}/cancel`, { reason });
        return response.data.data!.order;
    },
};

export default orderService;
