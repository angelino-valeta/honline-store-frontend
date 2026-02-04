'use client';

import { useEffect } from 'react';
import { useStoreSettings } from '@/stores/store-settings-store';

interface StoreSettingsProviderProps {
    children: React.ReactNode;
}

export function StoreSettingsProvider({ children }: StoreSettingsProviderProps) {
    const { loadSettings, isLoaded, settings } = useStoreSettings();

    useEffect(() => {
        // Load settings on mount
        loadSettings();
    }, [loadSettings]);

    useEffect(() => {
        // Apply branding colors as CSS variables
        if (isLoaded && settings.branding) {
            const root = document.documentElement;
            root.style.setProperty('--color-primary', settings.branding.primaryColor);
            root.style.setProperty('--color-secondary', settings.branding.secondaryColor);
            root.style.setProperty('--color-accent', settings.branding.accentColor);
        }
    }, [isLoaded, settings.branding]);

    useEffect(() => {
        // Update document title with store name
        if (isLoaded && settings.identity?.name) {
            // Don't override page-specific titles, just set a fallback
            if (!document.title || document.title === 'Next.js') {
                document.title = settings.identity.name;
            }
        }
    }, [isLoaded, settings.identity?.name]);

    return <>{children}</>;
}

export default StoreSettingsProvider;
