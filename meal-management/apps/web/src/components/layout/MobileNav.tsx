'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import { Home, QrCode, ScanLine, Menu, X, User, Star } from 'lucide-react';
import { useState } from 'react';

interface MobileNavProps {
    onScanClick?: () => void;
    onReviewClick?: () => void;
    userRole?: string;
}

export function MobileNav({ onScanClick, onReviewClick, userRole }: MobileNavProps) {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === '/dashboard') {
            return pathname === '/dashboard' || pathname === '/';
        }
        return pathname.startsWith(href);
    };

    return (
        <>
            {/* Height spacer to prevent content from being hidden behind nav */}
            <div className="h-16 lg:hidden" />

            {/* Bottom Navigation Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 lg:hidden pb-safe">
                <div className="flex items-center justify-around h-16 px-2">
                    {/* 1. Dashboard */}
                    <Link
                        href="/dashboard"
                        className={cn(
                            "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors",
                            isActive('/dashboard') ? "text-brand" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <Home size={22} strokeWidth={isActive('/dashboard') ? 2.5 : 2} />
                        <span className="text-[10px] font-bold">Lịch ăn</span>
                    </Link>

                    {/* 2. My QR */}
                    <Link
                        href="/my-qr"
                        className={cn(
                            "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors",
                            isActive('/my-qr') ? "text-brand" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <QrCode size={22} strokeWidth={isActive('/my-qr') ? 2.5 : 2} />
                        <span className="text-[10px] font-bold">QR Tôi</span>
                    </Link>

                    {/* 3. SCAN BUTTON (Prominent Center) */}
                    <div className="relative -top-5">
                        <button
                            onClick={onScanClick}
                            className="flex items-center justify-center w-14 h-14 rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform active:scale-95"
                        >
                            <ScanLine size={28} />
                        </button>
                    </div>

                    {/* 4. Review Button */}
                    <button
                        onClick={onReviewClick}
                        className={cn(
                            "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <Star size={22} />
                        <span className="text-[10px] font-bold">Đánh giá</span>
                    </button>

                    {/* 5. Menu / Profile */}
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className={cn(
                            "flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <Menu size={22} />
                        <span className="text-[10px] font-bold">Menu</span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay (Drawer) */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-[60] lg:hidden">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
                    <div className="absolute top-0 right-0 bottom-0 w-3/4 max-w-[300px] bg-white shadow-2xl animate-in slide-in-from-right duration-200 flex flex-col">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-800">Menu</h3>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm text-gray-500">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-2">
                            {['ADMIN_KITCHEN', 'ADMIN_SYSTEM'].includes(userRole || '') && (
                                <Link href="/meals" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 font-medium">
                                    <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center"><User size={18} /></span>
                                    Quản lý bữa ăn
                                </Link>
                            )}
                            {(userRole === 'HR' || userRole === 'ADMIN_SYSTEM') && (
                                <Link href="/accounts" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 font-medium">
                                    <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center"><User size={18} /></span>
                                    Cấp tài khoản
                                </Link>
                            )}

                            <div className="pt-4 mt-4 border-t border-gray-100">
                                <Link href="/change-password" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-600 font-medium">
                                    Đổi mật khẩu
                                </Link>
                                <button className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-600 font-medium mt-1">
                                    Đăng xuất
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
