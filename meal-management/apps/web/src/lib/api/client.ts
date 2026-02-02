import { APIError, NetworkError, UnauthorizedError } from './errors';
import type { APIResponse } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

type RequestMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestConfig {
    headers?: Record<string, string>;
    signal?: AbortSignal;
}

// Get token from Zustand store (localStorage)
const getToken = (): string | null => {
    if (typeof window === 'undefined') return null;
    try {
        const storage = localStorage.getItem('auth-storage');
        if (!storage) return null;
        const parsed = JSON.parse(storage);
        return parsed?.state?.token || null;
    } catch {
        return null;
    }
};

async function request<T>(
    method: RequestMethod,
    endpoint: string,
    body?: unknown,
    config: RequestConfig = {}
): Promise<T> {
    const token = getToken();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...config.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
            signal: config.signal,
        });

        const data: APIResponse<T> = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                // Clear auth state on unauthorized
                localStorage.removeItem('auth-storage');
                throw new UnauthorizedError(data.error?.message);
            }
            throw new APIError(
                data.error?.code || 'UNKNOWN_ERROR',
                data.error?.message || 'An error occurred',
                response.status
            );
        }

        if (!data.success) {
            throw new APIError(
                data.error?.code || 'UNKNOWN_ERROR',
                data.error?.message || 'Request failed',
                response.status
            );
        }

        return data.data;
    } catch (error) {
        if (error instanceof APIError) throw error;
        if (error instanceof TypeError) {
            throw new NetworkError('Unable to connect to server');
        }
        throw error;
    }
}

export const apiClient = {
    get: <T>(endpoint: string, config?: RequestConfig) =>
        request<T>('GET', endpoint, undefined, config),

    post: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        request<T>('POST', endpoint, body, config),

    put: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        request<T>('PUT', endpoint, body, config),

    patch: <T>(endpoint: string, body?: unknown, config?: RequestConfig) =>
        request<T>('PATCH', endpoint, body, config),

    delete: <T>(endpoint: string, config?: RequestConfig) =>
        request<T>('DELETE', endpoint, undefined, config),
};

export type { RequestConfig };
