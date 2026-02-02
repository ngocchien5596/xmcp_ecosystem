'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

// --- Inline Icons ---

const CalendarIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const IngredientsIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
);

const MenuIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3" />
    </svg>
);

const UsersIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const GuestIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

// --- Constants ---
const employeeCount = 142;
const guestCount = 3;

export default function MealDetailLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { id: string };
}) {
    const pathname = usePathname();
    const id = params.id; // Get dynamic ID
    const baseUrl = `/meals/${id}`;

    // Helper to check active tab
    // Exact match for 'ingredients' (default page) or starts with for others
    const isActive = (path: string) => {
        if (path === baseUrl) {
            // Active if it is the base URL (Ingredients)
            return pathname === baseUrl;
        }
        return pathname.startsWith(path);
    };

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] pt-[22px] px-[28px] relative">

            {/* Top Right Primary Button */}
            <div className="absolute top-[22px] right-[28px] z-10">
                <button className="h-[36px] bg-[#2563eb] hover:bg-blue-700 text-white font-medium text-sm px-5 rounded-lg shadow-sm transition-colors">
                    Bắt đầu
                </button>
            </div>

            {/* Top Left: Meal Info Card */}
            <div className="w-[300px] bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
                <h3 className="font-bold text-gray-900 text-[15px] mb-4">Thông tin bữa ăn</h3>
                <div className="space-y-4">
                    {/* Date Input */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] text-gray-500 font-medium">Ngày</label>
                        <div className="relative">
                            <input
                                type="text"
                                value="01/28/2026"
                                readOnly
                                className="w-full h-[36px] pl-3 pr-9 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <CalendarIcon />
                            </div>
                        </div>
                    </div>
                    {/* Meal Select */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] text-gray-500 font-medium">Bữa</label>
                        <div className="relative">
                            <select className="w-full h-[36px] pl-3 pr-9 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white appearance-none focus:outline-none focus:border-blue-500">
                                <option>Trưa</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <ChevronDownIcon />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Tabs + Content Card */}
            <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-5 min-h-[500px] flex flex-col">

                {/* Tab Bar */}
                <div className="flex items-center gap-8 border-b border-gray-100 mb-6">
                    {/* Tab 1: Ingredients (Active) */}
                    <Link href={`${baseUrl}/ingredients`} className={cn(
                        "group cursor-pointer pb-3 border-b-2 flex items-center gap-2",
                        isActive(`${baseUrl}/ingredients`) ? "border-blue-600" : "border-transparent hover:border-gray-200"
                    )}>
                        <span className={cn(isActive(`${baseUrl}/ingredients`) ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700")}>
                            <IngredientsIcon />
                        </span>
                        <span className={cn("text-[14px] font-medium", isActive(`${baseUrl}/ingredients`) ? "text-blue-600 font-semibold" : "text-gray-500 group-hover:text-gray-700")}>
                            Nguyên vật liệu
                        </span>
                    </Link>

                    {/* Tab 2: Menu */}
                    <Link href={`${baseUrl}/menu`} className={cn(
                        "group cursor-pointer pb-3 border-b-2 flex items-center gap-2",
                        isActive(`${baseUrl}/menu`) ? "border-blue-600" : "border-transparent hover:border-gray-200"
                    )}>
                        <span className={cn(isActive(`${baseUrl}/menu`) ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700")}>
                            <MenuIcon />
                        </span>
                        <span className={cn("text-[14px] font-medium", isActive(`${baseUrl}/menu`) ? "text-blue-600 font-semibold" : "text-gray-500 group-hover:text-gray-700")}>
                            Thực đơn
                        </span>
                    </Link>

                    {/* Tab 3: Staff List */}
                    <Link href={`${baseUrl}/staff`} className={cn(
                        "group cursor-pointer pb-3 border-b-2 flex items-center gap-2",
                        isActive(`${baseUrl}/staff`) ? "border-blue-600" : "border-transparent hover:border-gray-200"
                    )}>
                        <span className={cn(isActive(`${baseUrl}/staff`) ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700")}>
                            <UsersIcon />
                        </span>
                        <div className="flex items-center gap-1.5">
                            <span className={cn("text-[14px] font-medium", isActive(`${baseUrl}/staff`) ? "text-blue-600 font-semibold" : "text-gray-500 group-hover:text-gray-700")}>
                                Danh sách nhân viên đăng ký
                            </span>
                            <span className="bg-gray-100 text-gray-600 text-[11px] font-bold px-1.5 py-0.5 rounded-md">{employeeCount}</span>
                        </div>
                    </Link>

                    {/* Tab 4: Guests */}
                    <Link href={`${baseUrl}/guests`} className={cn(
                        "group cursor-pointer pb-3 border-b-2 flex items-center gap-2",
                        isActive(`${baseUrl}/guests`) ? "border-blue-600" : "border-transparent hover:border-gray-200"
                    )}>
                        <span className={cn(isActive(`${baseUrl}/guests`) ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700")}>
                            <GuestIcon />
                        </span>
                        <div className="flex items-center gap-1.5">
                            <span className={cn("text-[14px] font-medium", isActive(`${baseUrl}/guests`) ? "text-blue-600 font-semibold" : "text-gray-500 group-hover:text-gray-700")}>
                                Khách
                            </span>
                            <span className="bg-gray-100 text-gray-600 text-[11px] font-bold px-1.5 py-0.5 rounded-md">{guestCount}</span>
                        </div>
                    </Link>
                </div>

                {/* Content Area */}
                {children}

            </div>
        </div>
    );
}
