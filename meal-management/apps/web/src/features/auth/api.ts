import { apiClient } from '@/lib/api';
import type { LoginRequest, LoginResponse, User } from './types';

export const authApi = {
    login: (data: LoginRequest) =>
        apiClient.post<LoginResponse>('/auth/login', data),

    logout: () =>
        apiClient.post<void>('/auth/logout'),

    getMe: () =>
        apiClient.get<User>('/auth/me'),

    changePassword: (currentPassword: string, newPassword: string) =>
        apiClient.post<void>('/auth/change-password', { currentPassword, newPassword }),
};
