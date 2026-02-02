import api from '@/lib/api';
import { User, Address, ApiResponse } from '@/types';

export const authService = {
    /**
     * Request password reset
     */
    async forgotPassword(email: string): Promise<{ message: string }> {
        const response = await api.post<ApiResponse<{ message: string }>>('/auth/forgot-password', { email });
        return { message: response.data.message || 'Email enviado com sucesso' };
    },

    /**
     * Reset password with token
     */
    async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
        const response = await api.post<ApiResponse<{ message: string }>>('/auth/reset-password', {
            token,
            newPassword,
        });
        return { message: response.data.message || 'Senha redefinida com sucesso' };
    },

    /**
     * Get user profile
     */
    async getProfile(): Promise<User> {
        const response = await api.get<ApiResponse<{ user: User }>>('/auth/profile');
        return response.data.data!.user;
    },

    /**
     * Update user profile
     */
    async updateProfile(data: Partial<User>): Promise<User> {
        const response = await api.put<ApiResponse<{ user: User }>>('/auth/profile', data);
        return response.data.data!.user;
    },

    /**
     * Add address
     */
    async addAddress(address: Omit<Address, '_id'>): Promise<User> {
        const user = await this.getProfile();
        const addresses = [...user.addresses, address];
        return this.updateProfile({ addresses } as Partial<User>);
    },

    /**
     * Update address
     */
    async updateAddress(addressId: string, address: Partial<Address>): Promise<User> {
        const user = await this.getProfile();
        const addresses = user.addresses.map(addr =>
            addr._id === addressId ? { ...addr, ...address } : addr
        );
        return this.updateProfile({ addresses } as Partial<User>);
    },

    /**
     * Delete address
     */
    async deleteAddress(addressId: string): Promise<User> {
        const user = await this.getProfile();
        const addresses = user.addresses.filter(addr => addr._id !== addressId);
        return this.updateProfile({ addresses } as Partial<User>);
    },

    /**
     * Set default address
     */
    async setDefaultAddress(addressId: string): Promise<User> {
        const user = await this.getProfile();
        const addresses = user.addresses.map(addr => ({
            ...addr,
            isDefault: addr._id === addressId,
        }));
        return this.updateProfile({ addresses } as Partial<User>);
    },
};

export default authService;
