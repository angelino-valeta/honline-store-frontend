import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StoreSettings, defaultSettings, settingsService } from '@/services/settings-service';

interface StoreSettingsState {
    settings: StoreSettings;
    isLoading: boolean;
    isLoaded: boolean;
    error: string | null;

    // Actions
    loadSettings: () => Promise<void>;
    updateSettings: (data: Partial<StoreSettings>) => Promise<void>;

    // Helpers
    formatCurrency: (amount: number) => string;
    getStoreName: () => string;
    getLogo: () => string;
    getPrimaryColor: () => string;
    isFeatureEnabled: (feature: keyof StoreSettings['features']) => boolean;
}

export const useStoreSettings = create<StoreSettingsState>()(
    persist(
        (set, get) => ({
            settings: defaultSettings,
            isLoading: false,
            isLoaded: false,
            error: null,

            loadSettings: async () => {
                // Skip if already loaded
                if (get().isLoaded && !get().isLoading) {
                    return;
                }

                set({ isLoading: true, error: null });
                try {
                    const settings = await settingsService.getPublicSettings();
                    set({ settings, isLoading: false, isLoaded: true });
                } catch (error) {
                    console.error('Failed to load settings:', error);
                    set({
                        isLoading: false,
                        error: 'Failed to load settings',
                        isLoaded: true // Mark as loaded even on error to use defaults
                    });
                }
            },

            updateSettings: async (data) => {
                set({ isLoading: true, error: null });
                try {
                    const settings = await settingsService.updateSettings(data);
                    set({ settings, isLoading: false });
                } catch (error) {
                    console.error('Failed to update settings:', error);
                    set({ isLoading: false, error: 'Failed to update settings' });
                    throw error;
                }
            },

            // Currency formatting helper
            formatCurrency: (amount: number): string => {
                const { localization } = get().settings;
                const { currency } = localization;

                // Format number with proper separators
                const parts = amount.toFixed(2).split('.');
                const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, currency.thousandSeparator);
                const formattedNumber = integerPart + currency.decimalSeparator + parts[1];

                // Apply currency symbol position
                if (currency.position === 'before') {
                    return `${currency.symbol} ${formattedNumber}`;
                }
                return `${formattedNumber} ${currency.symbol}`;
            },

            // Helper to get store name
            getStoreName: (): string => {
                return get().settings.identity.name || defaultSettings.identity.name;
            },

            // Helper to get logo URL
            getLogo: (): string => {
                return get().settings.identity.logo || '';
            },

            // Helper to get primary color
            getPrimaryColor: (): string => {
                return get().settings.branding.primaryColor || defaultSettings.branding.primaryColor;
            },

            // Helper to check if a feature is enabled
            isFeatureEnabled: (feature): boolean => {
                const value = get().settings.features[feature];
                return typeof value === 'boolean' ? value : true;
            }
        }),
        {
            name: 'store-settings',
            partialize: (state) => ({
                settings: state.settings,
                isLoaded: Boolean(state.isLoaded)
            })
        }
    )
);

export default useStoreSettings;
