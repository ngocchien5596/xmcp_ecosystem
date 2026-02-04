'use client';

import React, { useEffect, useState } from 'react';
import { useMealDetail, useMeals } from '@/features/meals/hooks';
import { format, addDays } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils/cn';

// --- Icons ---
const UsersIcon = () => (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

import { MealDetail, MealEvent } from '@/features/meals/api';

export default function DisplayBoardPage({ params }: { params: { id: string } }) {
    const { id } = params;

    // Fetch current meal with 2s refresh
    const { data: meal, isLoading } = useMealDetail(id, {
        refetchInterval: 2000,
    }) as { data: MealDetail | undefined, isLoading: boolean };

    // Fetch tomorrow's meals to find the next one
    const tomorrow = addDays(new Date(), 1);
    const tomorrowStr = format(tomorrow, 'yyyy-MM-dd');
    const { data: allMeals } = useMeals(tomorrowStr, tomorrowStr) as { data: MealEvent[] | undefined };

    const tomorrowMeal = allMeals?.find(m => m.mealType === meal?.mealType) || allMeals?.[0];

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (isLoading && !meal) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!meal) return null;

    const totalRegistered = meal.registrations?.filter(r => !r.isCancelled).length || 0;
    const totalCheckins = meal.checkins?.length || 0;
    const progress = totalRegistered > 0 ? (totalCheckins / totalRegistered) * 100 : 0;

    const recentCheckins = [...(meal.checkins || [])].slice(0, 5);

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 flex flex-col gap-8 font-sans overflow-hidden">
            {/* Top Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden border border-white/10">
                        <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h1 className="text-5xl font-black tracking-tight uppercase">
                            {meal.mealType === 'LUNCH' ? 'Bữa Trưa' : 'Bữa Tối'}
                        </h1>
                        <p className="text-2xl text-slate-400 font-medium mt-1">
                            {format(new Date(meal.mealDate), "EEEE, 'Ngày' dd/MM/yyyy", { locale: vi })}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-6xl font-black tracking-tighter tabular-nums text-blue-400">
                        {format(currentTime, 'HH:mm:ss')}
                    </p>
                    <p className="text-xl text-slate-500 font-bold uppercase tracking-widest mt-1">Hệ thống quản lý suất ăn</p>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-12 gap-8 overflow-hidden">
                {/* Left Column: Menu & Ingredients */}
                <div className="col-span-12 xl:col-span-8 flex flex-col gap-8">
                    <div className="grid grid-cols-2 gap-8 flex-1">
                        {/* Today's Menu */}
                        <div className="bg-slate-900/50 rounded-3xl p-8 border border-white/5 flex flex-col">
                            <h2 className="text-3xl font-black mb-6 flex items-center gap-3 text-orange-400">
                                <span className="w-3 h-8 bg-orange-500 rounded-full"></span>
                                THỰC ĐƠN HÔM NAY
                            </h2>
                            <div className="flex-1 overflow-y-auto pr-4 space-y-4">
                                {meal.menuItems?.length > 0 ? meal.menuItems.map((item, idx) => (
                                    <div key={item.id} className="bg-white/5 p-6 rounded-2xl flex items-center gap-4 border border-white/5">
                                        <span className="text-2xl font-black text-slate-600 w-8">{idx + 1}.</span>
                                        <span className="text-3xl font-bold tracking-tight">{item.name}</span>
                                    </div>
                                )) : (
                                    <p className="text-2xl text-slate-500 italic">Đang cập nhật...</p>
                                )}
                            </div>
                        </div>

                        {/* Ingredients */}
                        <div className="bg-slate-900/50 rounded-3xl p-8 border border-white/5 flex flex-col">
                            <h2 className="text-3xl font-black mb-6 flex items-center gap-3 text-emerald-400">
                                <span className="w-3 h-8 bg-emerald-500 rounded-full"></span>
                                NGUYÊN VẬT LIỆU
                            </h2>
                            <div className="flex-1 overflow-y-auto pr-4 space-y-4">
                                {meal.ingredients?.length > 0 ? meal.ingredients.map((item) => (
                                    <div key={item.id} className="bg-white/5 p-5 rounded-2xl flex justify-between items-center border border-white/5 hover:bg-white/10 transition-colors">
                                        <span className="text-2xl font-bold tracking-tight">{item.name}</span>
                                        <div className="text-right">
                                            <span className="text-2xl font-black text-emerald-400 tabular-nums">{item.quantity}</span>
                                            <span className="text-lg text-slate-400 ml-2 font-bold">{item.unit}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-2xl text-slate-500 italic">Đang cập nhật...</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Tomorrow Preview */}
                    <div className="bg-orange-600/10 rounded-3xl p-8 border border-orange-500/20">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black flex items-center gap-3 text-orange-500 uppercase tracking-wide">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                                Thực đơn bữa {meal.mealType === 'LUNCH' ? 'trưa' : 'tối'} ngày mai
                            </h2>
                            <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">Xem trước</span>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {(tomorrowMeal && tomorrowMeal.menuItems && tomorrowMeal.menuItems.length > 0) ? tomorrowMeal.menuItems.map((item) => (
                                <div key={item.id} className="bg-white/5 px-6 py-3 rounded-xl border border-white/5 text-xl font-bold">
                                    {item.name}
                                </div>
                            )) : (
                                <p className="text-xl text-slate-500 italic">Đang cập nhật...</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Stats & Feed */}
                <div className="col-span-12 xl:col-span-4 flex flex-col gap-8">
                    {/* Stats Circle */}
                    <div className="bg-blue-600 rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
                        {/* Background Decoration */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>

                        <div className="relative z-10 w-full flex flex-col items-center">
                            <div className="relative inline-flex items-center justify-center mb-8">
                                <svg className="w-64 h-64 transform -rotate-90">
                                    <circle
                                        cx="128"
                                        cy="128"
                                        r="110"
                                        stroke="rgba(255,255,255,0.15)"
                                        strokeWidth="24"
                                        fill="transparent"
                                    />
                                    <circle
                                        cx="128"
                                        cy="128"
                                        r="110"
                                        stroke="white"
                                        strokeWidth="24"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 110}
                                        strokeDashoffset={2 * Math.PI * 110 * (1 - progress / 100)}
                                        strokeLinecap="round"
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-7xl font-black tracking-tighter leading-none">{totalCheckins}</span>
                                    <span className="text-2xl font-bold opacity-60 uppercase tracking-widest">Đã ăn</span>
                                </div>
                            </div>

                            <div className="w-full flex justify-between items-center px-4">
                                <div className="text-left">
                                    <p className="text-lg font-bold opacity-60 uppercase tracking-wider mb-1">Tổng đăng ký</p>
                                    <p className="text-4xl font-black">{totalRegistered}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold opacity-60 uppercase tracking-wider mb-1">Tỷ lệ</p>
                                    <p className="text-4xl font-black">{Math.round(progress)}%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Feed */}
                    <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 flex-1 flex flex-col overflow-hidden">
                        <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-slate-300">
                            <UsersIcon />
                            VỪA CHECK-IN
                        </h2>
                        <div className="flex-1 space-y-4 overflow-hidden">
                            {recentCheckins.length > 0 ? recentCheckins.map((checkin, idx) => (
                                <div
                                    key={checkin.id}
                                    className={cn(
                                        "bg-gradient-to-r from-white/5 to-transparent p-6 rounded-2xl border-l-4 border-blue-500 animate-in fade-in slide-in-from-right duration-500",
                                        idx === 0 ? "scale-105 border-l-8 border-emerald-500 bg-white/10" : "opacity-60"
                                    )}
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-3xl font-black tracking-tight truncate max-w-[200px]">
                                            {(checkin.employee?.fullName || checkin.guest?.fullName)?.toUpperCase()}
                                        </p>
                                        <span className="text-xl font-black text-blue-400 tabular-nums">
                                            {format(new Date(checkin.checkinTime), 'HH:mm:ss')}
                                        </span>
                                    </div>
                                    <p className="text-lg text-slate-500 font-bold tracking-widest mt-1">
                                        {checkin.employee?.employeeCode || 'KHÁCH'}
                                    </p>
                                </div>
                            )) : (
                                <div className="h-full flex flex-col items-center justify-center opacity-20">
                                    <svg className="w-32 h-32 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                        <circle cx="9" cy="7" r="4" /><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                    <p className="text-2xl font-black uppercase tracking-widest">Đang chờ phục vụ...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
