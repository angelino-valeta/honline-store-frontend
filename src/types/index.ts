// Type definitions for the e-commerce frontend

// ==================== User Types ====================
export interface User {
    id: string;
    _id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    role: 'user' | 'admin';
    isActive: boolean;
    isEmailVerified: boolean;
    addresses: Address[];
    preferences: UserPreferences;
    createdAt: string;
    updatedAt: string;
}

export interface Address {
    _id: string;
    type: 'home' | 'work' | 'other';
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault: boolean;
}

export interface UserPreferences {
    newsletter: boolean;
    notifications: {
        email: boolean;
        sms: boolean;
    };
    language: string;
}

// ==================== Product Types ====================
export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription?: string;
    sku: string;
    category: Category;
    brand: string;
    price: number;
    originalPrice?: number;
    cost?: number;
    images: ProductImage[];
    variants: ProductVariant[];
    stock: ProductStock;
    dimensions?: ProductDimensions;
    attributes: ProductAttribute[];
    tags: string[];
    isActive: boolean;
    isFeatured: boolean;
    isDigital: boolean;
    rating: ProductRating;
    seo?: ProductSEO;
    shipping?: ProductShipping;
    sales: ProductSales;
    views: number;
    createdAt: string;
    updatedAt: string;
    // Virtuals
    discountPercentage?: number;
    inStock?: boolean;
    lowStock?: boolean;
    primaryImage?: string;
}

export interface ProductImage {
    url: string;
    alt?: string;
    isPrimary: boolean;
}

export interface ProductVariant {
    name: string;
    type: 'color' | 'size' | 'material' | 'style';
    value: string;
    sku?: string;
    price?: number;
    stock: number;
    image?: string;
}

export interface ProductStock {
    quantity: number;
    minStock: number;
    maxStock: number;
    trackStock: boolean;
}

export interface ProductDimensions {
    weight?: number;
    length?: number;
    width?: number;
    height?: number;
}

export interface ProductAttribute {
    name: string;
    value: string;
}

export interface ProductRating {
    average: number;
    count: number;
}

export interface ProductSEO {
    title?: string;
    description?: string;
    keywords?: string[];
}

export interface ProductShipping {
    free: boolean;
    weight?: number;
    dimensions?: {
        length?: number;
        width?: number;
        height?: number;
    };
}

export interface ProductSales {
    total: number;
    monthly: number;
}

// ==================== Category Types ====================
export interface Category {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    icon?: string;
    parent?: string | Category;
    level: number;
    isActive: boolean;
    sortOrder: number;
    seo?: {
        title?: string;
        description?: string;
        keywords?: string[];
    };
    children?: Category[];
    productCount?: number;
}

// ==================== Cart Types ====================
export interface Cart {
    _id: string;
    user: string;
    items: CartItem[];
    subtotal: number;
    totalItems: number;
    lastModified: string;
    isEmpty: boolean;
}

export interface CartItem {
    _id: string;
    product: Product;
    quantity: number;
    variant?: {
        name?: string;
        value?: string;
    };
    price: number;
    addedAt: string;
}

// ==================== Order Types ====================
export interface Order {
    _id: string;
    orderNumber: string;
    user: User | string;
    items: OrderItem[];
    subtotal: number;
    shipping: OrderShipping;
    tax: number;
    discount: OrderDiscount;
    total: number;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    paymentDetails?: PaymentDetails;
    shippingAddress: ShippingAddress;
    billingAddress?: BillingAddress;
    notes?: string;
    statusHistory: StatusHistoryItem[];
    refunds: RefundItem[];
    estimatedDelivery?: string;
    deliveredAt?: string;
    cancelledAt?: string;
    cancelReason?: string;
    createdAt: string;
    updatedAt: string;
    // Virtuals
    totalItems?: number;
    canBeCancelled?: boolean;
    canBeRefunded?: boolean;
}

export interface OrderItem {
    product: string | Product;
    name: string;
    sku: string;
    price: number;
    quantity: number;
    variant?: {
        name?: string;
        value?: string;
    };
    image?: string;
}

export interface OrderShipping {
    cost: number;
    method: 'standard' | 'express' | 'pickup';
    estimatedDays: number;
    trackingCode?: string;
}

export interface OrderDiscount {
    amount: number;
    code?: string;
    type: 'percentage' | 'fixed';
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'processing' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'pix' | 'boleto' | 'mercadopago' | 'stripe';

export interface PaymentDetails {
    transactionId?: string;
    paymentId?: string;
    gateway?: string;
    installments?: number;
    cardLast4?: string;
    cardBrand?: string;
}

export interface ShippingAddress {
    name: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    phone?: string;
}

export interface BillingAddress extends ShippingAddress {
    document?: string;
}

export interface StatusHistoryItem {
    status: string;
    date: string;
    note?: string;
    updatedBy?: string;
}

export interface RefundItem {
    amount: number;
    reason?: string;
    date: string;
    refundId?: string;
    processedBy?: string;
}

// ==================== Review Types ====================
export interface Review {
    _id: string;
    user: User;
    product: string;
    order?: string;
    rating: number;
    title: string;
    comment: string;
    images?: { url: string; alt?: string }[];
    pros?: string[];
    cons?: string[];
    isVerifiedPurchase: boolean;
    isApproved: boolean;
    helpfulVotes: number;
    totalVotes: number;
    response?: {
        text: string;
        date: string;
        respondedBy: string;
    };
    createdAt: string;
    updatedAt: string;
    helpfulPercentage?: number;
}

// ==================== Wishlist Types ====================
export interface Wishlist {
    _id: string;
    user: string;
    items: WishlistItem[];
    totalItems: number;
    lastModified: string;
    isEmpty: boolean;
}

export interface WishlistItem {
    _id: string;
    product: Product;
    addedAt: string;
    notes?: string;
}

// ==================== API Response Types ====================
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    details?: unknown;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

// ==================== Auth Types ====================
export interface AuthResponse {
    user: User;
    token: string;
    refreshToken: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    phone?: string;
}
