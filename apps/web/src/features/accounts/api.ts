import { api } from '@/lib/api';
import type { Account, CreateAccountRequest } from './types';

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export const accountApi = {
    getAccounts: async () => {
        const response = await api.get<any, ApiResponse<Account[]>>('/accounts');
        return response.data;
    },

    createAccount: async (data: CreateAccountRequest) => {
        const response = await api.post<any, ApiResponse<Account>>('/accounts', data);
        return response.data;
    },
};
