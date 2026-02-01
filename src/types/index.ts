// Type definitions for the Angolan e-commerce frontend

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
    province: string; // Angolan provinces (Luanda, Benguela, etc.)
    country: string;
    isDefault: boolean;
}

export interface UserPreferences {
    newsletter: boolean;
    notifications: {
        email: boolean;
        sms: boolean;
        whatsapp: boolean;
    };
    language: string;
    currency: 'AOA' | 'USD' | 'EUR';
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
    currency: Currency;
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
    zone?: number;
}

export interface OrderDiscount {
    amount: number;
    code?: string;
    type: 'percentage' | 'fixed' | 'shipping';
}

// Currency type for Angola (primary) and international
export type Currency = 'AOA' | 'USD' | 'EUR';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'processing' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';

// Angolan payment methods + international (Stripe)
export type PaymentMethod =
    | 'multicaixa'      // Multicaixa Express - most popular in Angola
    | 'unitel_money'    // Unitel Money mobile payment
    | 'africell_money'  // Africell Money mobile payment
    | 'bank_transfer'   // Bank transfer (BFA, BAI, BIC, etc.)
    | 'stripe'          // International cards via Stripe
    | 'credit_card'     // Direct card payment
    | 'debit_card';     // Direct debit card

export interface PaymentDetails {
    transactionId?: string;
    paymentId?: string;
    gateway?: string;
    reference?: string;
    provider?: string;
    installments?: number;
    cardLast4?: string;
    cardBrand?: string;
    paidAt?: string;
    expiresAt?: string;
    instructions?: string[];
    bankDetails?: BankDetails;
    ussdCode?: string;
}

export interface BankDetails {
    bankCode: string;
    bankName: string;
    accountNumber: string;
    accountHolder: string;
    iban: string;
    reference: string;
    amount: number;
}

// Angolan address format
export interface ShippingAddress {
    name: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    province: string; // Angolan provinces
    country: string;
    phone?: string;
}

export interface BillingAddress extends ShippingAddress {
    nif?: string; // NIF (Número de Identificação Fiscal) - Angolan tax ID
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

// ==================== Angolan Provinces ====================
export interface Province {
    code: string;
    name: string;
    capital: string;
    zone: number;
}

export const ANGOLAN_PROVINCES: Province[] = [
    { code: 'LUA', name: 'Luanda', capital: 'Luanda', zone: 1 },
    { code: 'BGU', name: 'Benguela', capital: 'Benguela', zone: 2 },
    { code: 'HMB', name: 'Huambo', capital: 'Huambo', zone: 2 },
    { code: 'BIE', name: 'Bié', capital: 'Cuíto', zone: 3 },
    { code: 'CAB', name: 'Cabinda', capital: 'Cabinda', zone: 3 },
    { code: 'CNN', name: 'Cunene', capital: 'Ondjiva', zone: 3 },
    { code: 'HLA', name: 'Huíla', capital: 'Lubango', zone: 2 },
    { code: 'KDN', name: 'Kwando Kubango', capital: 'Menongue', zone: 4 },
    { code: 'KNZ', name: 'Kwanza Norte', capital: "N'Dalatando", zone: 2 },
    { code: 'KSL', name: 'Kwanza Sul', capital: 'Sumbe', zone: 2 },
    { code: 'LNO', name: 'Lunda Norte', capital: 'Dundo', zone: 4 },
    { code: 'LSL', name: 'Lunda Sul', capital: 'Saurimo', zone: 4 },
    { code: 'MAL', name: 'Malanje', capital: 'Malanje', zone: 3 },
    { code: 'MOX', name: 'Moxico', capital: 'Luena', zone: 4 },
    { code: 'NAM', name: 'Namibe', capital: 'Moçâmedes', zone: 3 },
    { code: 'UIG', name: 'Uíge', capital: 'Uíge', zone: 3 },
    { code: 'ZAI', name: 'Zaire', capital: "M'Banza-Kongo", zone: 3 },
    { code: 'BGO', name: 'Bengo', capital: 'Caxito', zone: 1 }
];

// ==================== Payment Method Info ====================
export interface PaymentMethodInfo {
    id: PaymentMethod;
    name: string;
    description: string;
    icon: string;
    available: boolean;
    currencies: Currency[];
    prefixes?: string[]; // Mobile prefixes for phone validation
}

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
    {
        id: 'multicaixa',
        name: 'Multicaixa Express',
        description: 'Pagamento móvel via Multicaixa Express',
        icon: 'smartphone',
        available: true,
        currencies: ['AOA']
    },
    {
        id: 'unitel_money',
        name: 'Unitel Money',
        description: 'Pagamento via Unitel Money',
        icon: 'phone',
        available: true,
        currencies: ['AOA'],
        prefixes: ['92', '93', '94']
    },
    {
        id: 'africell_money',
        name: 'Africell Money',
        description: 'Pagamento via Africell Money',
        icon: 'phone',
        available: true,
        currencies: ['AOA'],
        prefixes: ['95', '96']
    },
    {
        id: 'bank_transfer',
        name: 'Transferência Bancária',
        description: 'Transferência para conta bancária (BFA, BAI, BIC)',
        icon: 'landmark',
        available: true,
        currencies: ['AOA', 'USD']
    },
    {
        id: 'stripe',
        name: 'Cartão Internacional',
        description: 'Visa, Mastercard, American Express',
        icon: 'credit-card',
        available: true,
        currencies: ['USD', 'EUR']
    }
];

// ==================== Angolan Banks ====================
export interface Bank {
    code: string;
    name: string;
    swift: string;
}

export const ANGOLAN_BANKS: Bank[] = [
    { code: 'BFA', name: 'Banco de Fomento Angola', swift: 'BFAAAOPL' },
    { code: 'BAI', name: 'Banco Angolano de Investimentos', swift: 'BAIPAOLU' },
    { code: 'BIC', name: 'Banco BIC', swift: 'BESCAOLU' },
    { code: 'BPC', name: 'Banco de Poupança e Crédito', swift: 'BPCRAOPL' },
    { code: 'BCS', name: 'Banco Caixa Geral Totta de Angola', swift: 'TOTAAOLU' },
    { code: 'BMA', name: 'Banco Millennium Atlântico', swift: 'ATLANTAO' },
    { code: 'BNI', name: 'Banco de Negócios Internacional', swift: 'BNIAAOLU' },
    { code: 'SOL', name: 'Banco Sol', swift: 'BSOLAOLU' },
    { code: 'KVE', name: 'Banco Keve', swift: 'BKEVAOLU' },
    { code: 'VTB', name: 'Banco VTB África', swift: 'VTBAOLU' }
];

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

// ==================== Checkout Types ====================
export interface CheckoutData {
    items: CartItem[];
    shippingAddress: ShippingAddress;
    billingAddress?: BillingAddress;
    paymentMethod: PaymentMethod;
    notes?: string;
    couponCode?: string;
}

export interface ShippingZone {
    zone: number;
    name: string;
    baseCost: number;
    freeAbove: number;
    estimatedDays: string;
}

export const SHIPPING_ZONES: ShippingZone[] = [
    { zone: 1, name: 'Grande Luanda', baseCost: 1500, freeAbove: 50000, estimatedDays: '1-2 dias' },
    { zone: 2, name: 'Cidades Principais', baseCost: 3500, freeAbove: 75000, estimatedDays: '3-5 dias' },
    { zone: 3, name: 'Provincial', baseCost: 5500, freeAbove: 100000, estimatedDays: '5-7 dias' },
    { zone: 4, name: 'Remoto', baseCost: 8000, freeAbove: 150000, estimatedDays: '7-14 dias' }
];
