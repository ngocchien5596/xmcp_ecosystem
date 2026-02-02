export interface User {
    id: string;
    employeeCode: string;
    fullName: string;
    email: string | null;
    role: 'ADMIN_SYSTEM' | 'ADMIN_KITCHEN' | 'EMPLOYEE';
    department: string;
    position: string;
}

export interface LoginRequest {
    employeeCode: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    user: User;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}
