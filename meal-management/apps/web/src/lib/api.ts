import axios, { type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

import { useAuthStore } from '@/features/auth';

api.interceptors.response.use(
    (response: AxiosResponse) => response.data,
    (error: AxiosError<any>) => {
        if (error.response?.status === 401) {
            // Call logout action from store to clear state
            useAuthStore.getState().logout();
        }
        return Promise.reject(error.response?.data || error.message);
    }
);

