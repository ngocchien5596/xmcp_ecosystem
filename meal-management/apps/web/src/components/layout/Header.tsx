'use client';

import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useLogout } from '@/features/auth';

// HeaderProps interface remains below

interface HeaderProps {
    user?: {
        fullName: string;
        employeeCode: string;
    };
}

export function Header({ user }: HeaderProps) {
    const { logout } = useLogout();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    if (!mounted) return <header className="h-[72px] bg-white border-b border-gray-200 shadow-sm z-10" />;

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    };

    const getInitial = (name: string) => {
        return name.charAt(0).toUpperCase();
    };

    return (
        <header className="h-16 lg:h-[72px] bg-white border-b border-gray-200 flex items-center px-4 lg:px-6 shrink-0 justify-between">
            {/* Left - Logo */}
            <div className="flex items-center">
                <div className="w-10 h-10 lg:w-11 lg:h-11 bg-white rounded flex items-center justify-center overflow-hidden border border-gray-100">
                    <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                </div>
                <div className="ml-3 lg:ml-4">
                    <h1 className="text-base lg:text-lg font-bold text-gray-900 leading-tight line-clamp-1">
                        Hệ thống Quản lý suất ăn
                    </h1>
                    <p className="text-xs lg:text-sm text-gray-500 leading-tight hidden sm:block">
                        Công ty CP Xi măng Cẩm phả
                    </p>
                </div>
            </div>

            {/* Center - Time (Hidden on Mobile) */}
            <div className="flex-1 flex justify-center hidden lg:flex">
                <div className="text-center">
                    <div className="text-3xl font-semibold text-gray-900">{formatTime(currentTime)}</div>
                    <div className="text-sm text-gray-500">{formatDate(currentTime)}</div>
                </div>
            </div>

            {/* Right - User */}
            <div className="flex items-center gap-2 lg:gap-4">
                <div className="text-right hidden sm:block">
                    <div className="font-semibold text-vttext-primary text-sm lg:text-base">{user?.fullName || 'Guest'}</div>
                    <div className="text-xs lg:text-sm text-vttext-secondary">MNV: {user?.employeeCode || '---'}</div>
                </div>
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-brand rounded-full flex items-center justify-center text-white font-semibold text-sm lg:text-base">
                    {user?.fullName ? getInitial(user.fullName) : 'G'}
                </div>
                <button
                    onClick={logout}
                    className="p-1.5 lg:p-2 text-vttext-muted hover:text-brand hover:bg-brand-soft rounded-lg transition-all duration-200"
                    title="Đăng xuất"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}
