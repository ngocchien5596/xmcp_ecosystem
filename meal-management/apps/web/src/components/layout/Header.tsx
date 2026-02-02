'use client';

import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useLogout } from '@/features/auth';

// Icons
const ForkSpoonIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 3C7 2.44772 6.55228 2 6 2C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22C6.55228 22 7 21.5523 7 21V14H8C9.10457 14 10 13.1046 10 12V5C10 3.89543 9.10457 3 8 3H7Z" />
        <path d="M19 3C19 2.44772 18.5523 2 18 2C17.4477 2 17 2.44772 17 3V21C17 21.5523 17.4477 22 18 22C18.5523 22 19 21.5523 19 21V14H20C21.1046 14 22 13.1046 22 12V5C22 3.89543 21.1046 3 20 3H19Z" />
        <path d="M12 2C11.4477 2 11 2.44772 11 3V10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10V3C13 2.44772 12.5523 2 12 2Z" />
        <path d="M12 13C11.4477 13 11 13.4477 11 14V21C11 21.5523 11.4477 22 12 22C12.5523 22 13 21.5523 13 21V14C13 13.4477 12.5523 13 12 13Z" />
    </svg>
);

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
        <header className="h-[72px] bg-white border-b border-gray-200 flex items-center px-6 shrink-0">
            {/* Left - Logo */}
            <div className="flex items-center">
                <div className="w-11 h-11 bg-black rounded flex items-center justify-center">
                    <ForkSpoonIcon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                    <h1 className="text-lg font-bold text-gray-900 leading-tight">
                        Hệ thống Quản lý suất ăn
                    </h1>
                    <p className="text-sm text-gray-500 leading-tight">
                        Công ty CP Xi măng Cẩm phả
                    </p>
                </div>
            </div>

            {/* Center - Time */}
            <div className="flex-1 flex justify-center">
                <div className="text-center">
                    <div className="text-3xl font-semibold text-gray-900">{formatTime(currentTime)}</div>
                    <div className="text-sm text-gray-500">{formatDate(currentTime)}</div>
                </div>
            </div>

            {/* Right - User */}
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <div className="font-semibold text-gray-900">{user?.fullName || 'Guest'}</div>
                    <div className="text-sm text-gray-500">MNV: {user?.employeeCode || '---'}</div>
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.fullName ? getInitial(user.fullName) : 'G'}
                </div>
                <button
                    onClick={logout}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                    title="Đăng xuất"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}
