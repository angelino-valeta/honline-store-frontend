'use client';

import { useEffect } from 'react';
import { useStoreSettings } from '@/stores/store-settings-store';

interface StoreSettingsProviderProps {
    children: React.ReactNode;
}

// Helper: convert hex color to RGB string for CSS opacity support
function hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return '0, 0, 0';
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}

export function StoreSettingsProvider({ children }: StoreSettingsProviderProps) {
    const { loadSettings, isLoaded, settings } = useStoreSettings();

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    // Apply branding colors as CSS variables
    useEffect(() => {
        if (isLoaded && settings.branding) {
            const root = document.documentElement;

            // Hex values
            root.style.setProperty('--color-primary', settings.branding.primaryColor);
            root.style.setProperty('--color-secondary', settings.branding.secondaryColor);
            root.style.setProperty('--color-accent', settings.branding.accentColor);

            // RGB values for opacity support: e.g. rgba(var(--color-primary-rgb), 0.5)
            root.style.setProperty('--color-primary-rgb', hexToRgb(settings.branding.primaryColor));
            root.style.setProperty('--color-secondary-rgb', hexToRgb(settings.branding.secondaryColor));
            root.style.setProperty('--color-accent-rgb', hexToRgb(settings.branding.accentColor));
        }
    }, [isLoaded, settings.branding]);

    // Apply favicon
    useEffect(() => {
        if (isLoaded && settings.identity?.favicon) {
            let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
            if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.head.appendChild(link);
            }
            link.href = settings.identity.favicon;
        }
    }, [isLoaded, settings.identity?.favicon]);

    // Apply font family
    useEffect(() => {
        if (isLoaded && settings.branding?.fontFamily) {
            document.documentElement.style.setProperty('--font-brand', settings.branding.fontFamily);
        }
    }, [isLoaded, settings.branding?.fontFamily]);

    // Update document title with store name
    useEffect(() => {
        if (isLoaded && settings.identity?.name) {
            if (!document.title || document.title === 'Next.js') {
                document.title = settings.identity.name;
            }
        }
    }, [isLoaded, settings.identity?.name]);

    return <>{children}</>;
}

export default StoreSettingsProvider;
