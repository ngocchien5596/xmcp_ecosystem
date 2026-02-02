'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/features/auth';

// Placeholder for background image
const bgUrl = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80";

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading, error } = useAuthStore();
    const [employeeCode, setEmployeeCode] = useState('');
    const [password, setPassword] = useState('');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await login(employeeCode, password);
        if (success) {
            router.push('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Header */}
            <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 shrink-0 z-20">
                {/* Logo icon container */}
                <div className="w-11 h-11 bg-black rounded flex items-center justify-center">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M7 3C7 2.44772 6.55228 2 6 2C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22C6.55228 22 7 21.5523 7 21V14H8C9.10457 14 10 13.1046 10 12V5C10 3.89543 9.10457 3 8 3H7Z"
                            fill="white"
                        />
                        <path
                            d="M19 3C19 2.44772 18.5523 2 18 2C17.4477 2 17 2.44772 17 3V21C17 21.5523 17.4477 22 18 22C18.5523 22 19 21.5523 19 21V14H20C21.1046 14 22 13.1046 22 12V5C22 3.89543 21.1046 3 20 3H19Z"
                            fill="white"
                        />
                        <path
                            d="M12 2C11.4477 2 11 2.44772 11 3V10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10V3C13 2.44772 12.5523 2 12 2Z"
                            fill="white"
                        />
                        <path
                            d="M12 13C11.4477 13 11 13.4477 11 14V21C11 21.5523 11.4477 22 12 22C12.5523 22 13 21.5523 13 21V14C13 13.4477 12.5523 13 12 13Z"
                            fill="white"
                        />
                    </svg>
                </div>

                {/* Title */}
                <div className="ml-4">
                    <h1 className="text-lg font-bold text-gray-900 leading-tight">
                        Hệ thống Quản lý suất ăn
                    </h1>
                    <p className="text-sm text-gray-500 leading-tight">
                        Công ty CP Xi măng Cẩm phả
                    </p>
                </div>
            </header>

            {/* Main content with background */}
            <main
                className="flex-1 relative flex items-center justify-center p-4 overflow-hidden"
                style={{
                    backgroundImage: `url(${bgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/60 z-0" />

                {/* Login card */}
                <div className="relative z-10 w-full max-w-[480px] bg-white rounded-xl shadow-2xl p-10">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Đăng nhập</h2>
                        <p className="text-gray-500 italic text-sm">Vui lòng đăng nhập để sử dụng hệ thống</p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-center gap-3">
                            <svg className="w-5 h-5 text-red-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <p className="text-sm text-red-600 font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Employee Code Field */}
                        <div>
                            <label className="flex items-center gap-2 mb-2">
                                {/* User icon */}
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="text-gray-600"
                                >
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                </svg>
                                <span className="font-semibold text-gray-700">Mã nhân viên</span>
                            </label>
                            <input
                                type="text"
                                value={employeeCode}
                                onChange={(e) => setEmployeeCode(e.target.value)}
                                placeholder="Nhập mã nhân viên ..."
                                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-gray-400 placeholder:italic transition-all duration-200"
                                required
                            />
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="flex items-center gap-2 mb-2">
                                {/* Lock icon */}
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="text-gray-600"
                                >
                                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                                </svg>
                                <span className="font-semibold text-gray-700">Mật khẩu</span>
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isLoading ? 'ĐANG ĐĂNG NHẬP...' : 'ĐĂNG NHẬP'}
                            </button>
                        </div>

                        {/* Help Link */}
                        <div className="text-center">
                            <a
                                href="#"
                                className="inline-block mt-4 text-primary font-medium underline text-sm hover:text-primary/80 transition-colors cursor-pointer"
                            >
                                Quên mật khẩu, liên hệ với Admin để cấp lại
                            </a>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
