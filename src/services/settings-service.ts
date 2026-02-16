import api from '@/lib/api';
import { ApiResponse } from '@/types';

export interface HeroBanner {
    _id?: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    ctaText: string;
    ctaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    gradient: string;
    isActive: boolean;
    sortOrder: number;
}

export interface StoreSettings {
    _id?: string;
    identity: {
        name: string;
        tagline: string;
        description: string;
        logo: string;
        logoLight: string;
        favicon: string;
    };
    contact: {
        email: string;
        phone: string;
        whatsapp: string;
        address: {
            street: string;
            city: string;
            province: string;
            country: string;
            postalCode: string;
        };
    };
    localization: {
        country: 'AO' | 'PT' | 'BR' | 'MZ' | 'CV';
        currency: {
            code: string;
            symbol: string;
            position: 'before' | 'after';
            decimalSeparator: string;
            thousandSeparator: string;
        };
        language: 'pt-AO' | 'pt-PT' | 'pt-BR' | 'en';
        timezone: string;
        dateFormat: string;
    };
    branding: {
        primaryColor: string;
        secondaryColor: string;
        accentColor: string;
        headerStyle: 'light' | 'dark' | 'gradient';
        fontFamily: string;
        borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
    };
    social: {
        facebook: string;
        instagram: string;
        twitter: string;
        youtube: string;
        linkedin: string;
        tiktok: string;
    };
    payments: {
        multicaixa: { enabled: boolean; merchantId: string };
        bankTransfer: { enabled: boolean; bankName: string; iban: string; accountHolder: string; swift: string };
        cashOnDelivery: { enabled: boolean; description: string };
        paypal: { enabled: boolean; clientId: string };
        stripe: { enabled: boolean; publicKey: string };
    };
    shipping: {
        defaultPrice: number;
        freeShippingMinimum: number;
        enableFreeShipping: boolean;
        estimatedDays: { min: number; max: number };
        zones: Array<{ name: string; provinces: string[]; price: number; estimatedDays: { min: number; max: number } }>;
    };
    notifications: {
        emailNewOrder: boolean;
        emailLowStock: boolean;
        emailNewCustomer: boolean;
        lowStockThreshold: number;
        adminEmails: string[];
    };
    seo: {
        metaTitle: string;
        metaDescription: string;
        metaKeywords: string[];
        googleAnalyticsId: string;
        facebookPixelId: string;
        ogImage: string;
    };
    features: {
        enableWishlist: boolean;
        enableReviews: boolean;
        enableCoupons: boolean;
        enableGuestCheckout: boolean;
        enableMultiCurrency: boolean;
        enableProductComparison: boolean;
        maintenanceMode: boolean;
        maintenanceMessage: string;
    };
    heroBanners: HeroBanner[];
    legal: {
        termsOfService: string;
        privacyPolicy: string;
        returnPolicy: string;
        cookiePolicy: string;
    };
}

// Default settings for fallback
export const defaultSettings: StoreSettings = {
    identity: {
        name: 'Minha Loja',
        tagline: '',
        description: '',
        logo: '',
        logoLight: '',
        favicon: ''
    },
    contact: {
        email: '',
        phone: '',
        whatsapp: '',
        address: {
            street: '',
            city: '',
            province: '',
            country: '',
            postalCode: ''
        }
    },
    localization: {
        country: 'AO',
        currency: {
            code: 'AOA',
            symbol: 'Kz',
            position: 'after',
            decimalSeparator: ',',
            thousandSeparator: '.'
        },
        language: 'pt-AO',
        timezone: 'Africa/Luanda',
        dateFormat: 'DD/MM/YYYY'
    },
    branding: {
        primaryColor: '#F97316',
        secondaryColor: '#1F2937',
        accentColor: '#10B981',
        headerStyle: 'light',
        fontFamily: 'Inter',
        borderRadius: 'lg'
    },
    social: {
        facebook: '',
        instagram: '',
        twitter: '',
        youtube: '',
        linkedin: '',
        tiktok: ''
    },
    payments: {
        multicaixa: { enabled: true, merchantId: '' },
        bankTransfer: { enabled: true, bankName: '', iban: '', accountHolder: '', swift: '' },
        cashOnDelivery: { enabled: true, description: 'Pague no ato da entrega' },
        paypal: { enabled: false, clientId: '' },
        stripe: { enabled: false, publicKey: '' }
    },
    shipping: {
        defaultPrice: 1500,
        freeShippingMinimum: 25000,
        enableFreeShipping: true,
        estimatedDays: { min: 2, max: 5 },
        zones: []
    },
    notifications: {
        emailNewOrder: true,
        emailLowStock: true,
        emailNewCustomer: true,
        lowStockThreshold: 10,
        adminEmails: []
    },
    seo: {
        metaTitle: '',
        metaDescription: '',
        metaKeywords: [],
        googleAnalyticsId: '',
        facebookPixelId: '',
        ogImage: ''
    },
    features: {
        enableWishlist: true,
        enableReviews: true,
        enableCoupons: true,
        enableGuestCheckout: false,
        enableMultiCurrency: false,
        enableProductComparison: false,
        maintenanceMode: false,
        maintenanceMessage: 'Estamos em manutenção. Voltaremos em breve!'
    },
    heroBanners: [],
    legal: {
        termsOfService: '',
        privacyPolicy: '',
        returnPolicy: '',
        cookiePolicy: ''
    }
};

export const settingsService = {
    /**
     * Get public store settings
     */
    async getPublicSettings(): Promise<StoreSettings> {
        try {
            const response = await api.get<ApiResponse<StoreSettings>>('/settings');
            return response.data.data || defaultSettings;
        } catch (error) {
            console.error('Error fetching settings:', error);
            return defaultSettings;
        }
    },

    /**
     * Get admin store settings (includes sensitive data)
     */
    async getAdminSettings(): Promise<StoreSettings> {
        const response = await api.get<ApiResponse<StoreSettings>>('/admin/settings');
        return response.data.data!;
    },

    /**
     * Update store settings (admin only)
     */
    async updateSettings(data: Partial<StoreSettings>): Promise<StoreSettings> {
        const response = await api.put<ApiResponse<StoreSettings>>('/admin/settings', data);
        return response.data.data!;
    },

    /**
     * Get active hero banners (public)
     */
    async getBanners(): Promise<HeroBanner[]> {
        try {
            const response = await api.get<ApiResponse<{ banners: HeroBanner[] }>>('/settings/banners');
            return response.data.data?.banners || [];
        } catch (error) {
            console.error('Error fetching banners:', error);
            return [];
        }
    },

    /**
     * Update hero banners (admin only)
     */
    async updateBanners(banners: HeroBanner[]): Promise<StoreSettings> {
        const response = await api.put<ApiResponse<StoreSettings>>('/admin/settings', { heroBanners: banners });
        return response.data.data!;
    }
};

export default settingsService;
