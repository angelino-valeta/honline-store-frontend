import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import Cookies from 'js-cookie';
import api from '@/lib/api';
import { User, AuthResponse, LoginCredentials, RegisterData } from '@/types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    // Actions
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => void;
    fetchProfile: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
    clearError: () => void;
    setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (credentials: LoginCredentials) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.post<{ success: boolean; data: AuthResponse }>('/auth/login', credentials);
                    const { user, token, refreshToken } = response.data.data;

                    // Store tokens in cookies
                    Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'lax' });
                    Cookies.set('refreshToken', refreshToken, { expires: 30, secure: true, sameSite: 'lax' });

                    set({
                        user,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: unknown) {
                    const message = error instanceof Error
                        ? error.message
                        : 'Erro ao fazer login';
                    set({ isLoading: false, error: message });
                    throw error;
                }
            },

            register: async (data: RegisterData) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.post<{ success: boolean; data: AuthResponse }>('/auth/register', data);
                    const { user, token, refreshToken } = response.data.data;

                    Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'lax' });
                    Cookies.set('refreshToken', refreshToken, { expires: 30, secure: true, sameSite: 'lax' });

                    set({
                        user,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (error: unknown) {
                    const message = error instanceof Error
                        ? error.message
                        : 'Erro ao criar conta';
                    set({ isLoading: false, error: message });
                    throw error;
                }
            },

            logout: () => {
                Cookies.remove('token');
                Cookies.remove('refreshToken');
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            fetchProfile: async () => {
                const token = Cookies.get('token');
                if (!token) return;

                set({ isLoading: true });
                try {
                    const response = await api.get<{ success: boolean; data: { user: User } }>('/auth/profile');
                    set({
                        user: response.data.data.user,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch {
                    get().logout();
                    set({ isLoading: false });
                }
            },

            updateProfile: async (data: Partial<User>) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await api.patch<{ success: boolean; data: { user: User } }>('/auth/profile', data);
                    set({
                        user: response.data.data.user,
                        isLoading: false,
                    });
                } catch (error: unknown) {
                    const message = error instanceof Error
                        ? error.message
                        : 'Erro ao atualizar perfil';
                    set({ isLoading: false, error: message });
                    throw error;
                }
            },

            clearError: () => set({ error: null }),

            setUser: (user: User | null) => set({
                user,
                isAuthenticated: !!user
            }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated
            }),
        }
    )
);
