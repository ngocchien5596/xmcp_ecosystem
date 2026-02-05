'use client';

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { MealDetail, MealEvent } from '@/features/meals/api';

/**
 * CanteenBoardContent Component
 * Pixel-perfect display board for Canteen information.
 * Reference: 1440px Desktop.
 */

interface CanteenBoardContentProps {
    currentMeal: MealDetail;
    todayMeals: MealEvent[];
    tomorrowMeals: MealEvent[];
}

// --- Icons (Thin-line SVG style) ---
const ForkIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2V22" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17 2V10C17 11.1046 16.1046 12 15 12C13.8954 12 13 11.1046 13 10V2" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 2V10C7 11.1046 7.89543 12 9 12C10.1046 12 11 11.1046 11 10V2" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 22V12" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const HistoryIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 11C10.9853 11 13 8.98528 13 6.5C13 4.01472 10.9853 2 8.5 2C6.01472 2 4 4.01472 4 6.5C4 8.98528 6.01472 11 8.5 11Z" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 2.13C18.8606 2.35251 19.623 2.85501 20.1673 3.55811C20.7117 4.2612 21.0048 5.12548 21 6.0125C21.0048 6.89952 20.7117 7.7638 20.1673 8.46689C19.623 9.16999 18.8606 9.67249 18 9.895" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const BoxIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 8V16C21 16.5304 20.7893 17.0391 20.4142 17.4142C20.0391 17.7893 19.5304 18 19 18H5C4.46957 18 3.96086 17.7893 3.58579 17.4142C3.21071 17.0391 3 16.5304 3 16V8" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 5H2C1.44772 5 1 5.44772 1 6V8H23V6C23 5.44772 22.5523 5 22 5Z" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 12H14" stroke="#E11D2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CalendarIcon = ({ color = "#E11D2E" }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 2V6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 2V6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 10H21" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const CanteenBoardContent: React.FC<CanteenBoardContentProps> = ({ currentMeal, todayMeals, tomorrowMeals }) => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const totalRegistered = currentMeal.registrations?.filter(r => !r.isCancelled).length || 0;
    const totalCheckins = currentMeal.checkins?.length || 0;
    const progress = totalRegistered > 0 ? (totalCheckins / totalRegistered) * 100 : 0;

    const todayLunch = todayMeals.find(m => m.mealType === 'LUNCH');
    const todayDinner = todayMeals.find(m => m.mealType === 'DINNER');
    const tomorrowLunch = tomorrowMeals.find(m => m.mealType === 'LUNCH');
    const tomorrowDinner = tomorrowMeals.find(m => m.mealType === 'DINNER');

    const recentHistory = [...(currentMeal.checkins || [])]
        .sort((a, b) => new Date(b.checkinTime).getTime() - new Date(a.checkinTime).getTime())
        .slice(0, 6);

    const totalCost = currentMeal.ingredients?.reduce((sum, item) => sum + item.totalPrice, 0) || 0;

    // Split ingredients for the two columns
    const half = Math.ceil((currentMeal.ingredients?.length || 0) / 2);
    const leftIngredients = currentMeal.ingredients?.slice(0, half) || [];
    const rightIngredients = currentMeal.ingredients?.slice(half) || [];

    return (
        <div className="min-h-screen bg-[#f8fafc] p-4 flex justify-center items-start overflow-auto">
            <div className="w-full max-w-[1440px] bg-white rounded-xl border border-[#e5e7eb] shadow-sm overflow-hidden flex flex-col">

                {/* 2A: TOP STRIP */}
                <div className="h-14 bg-[#fafafa] border-b border-[#e5e7eb] flex items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                            <ForkIcon />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold text-[#1e293b] leading-tight flex items-center gap-2">
                                BẢNG THÔNG TIN NHÀ ĂN
                            </h1>
                            <div className="flex">
                                <span className="bg-[#fee2e2] text-[#E11D2E] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#fecaca] uppercase">
                                    {currentMeal.mealType === 'LUNCH' ? 'BỮA TRƯA' : 'BỮA TỐI'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-10">
                        <div className="text-center">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">HÔM NAY</p>
                            <p className="text-base font-bold text-[#1e293b]">
                                {format(new Date(currentMeal.mealDate), "EEEE, dd/MM/yyyy", { locale: vi })}
                            </p>
                        </div>
                        {/* <div className="text-center">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">CA LÀM VIỆC</p>
                            <p className="text-base font-bold text-[#1e293b]">Hành chính</p>
                        </div> */}
                    </div>

                    <div className="bg-[#E11D2E] text-white px-5 py-1.5 rounded-xl shadow-lg shadow-red-200">
                        <span className="text-2xl font-bold tracking-widest tabular-nums">{format(currentTime, 'HH:mm:ss')}</span>
                    </div>
                </div>

                {/* 2B: MAIN BODY */}
                <div className="p-4 grid grid-cols-12 gap-4">

                    {/* LEFT COLUMN (68% approx) */}
                    <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">

                        {/* 3.1: THỰC ĐƠN HÔM NAY */}
                        <div className="bg-white rounded-lg border border-[#e5e7eb] shadow-xs flex flex-col">
                            <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center gap-3">
                                <div className="w-8 h-8 rounded-md bg-red-50 flex items-center justify-center">
                                    <CalendarIcon />
                                </div>
                                <h2 className="text-base font-black text-[#E11D2E] uppercase tracking-wide">THỰC ĐƠN HÔM NAY</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-[#f1f5f9]">
                                <div className="p-4 flex flex-col gap-3">
                                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wide">BỮA TRƯA</h3>
                                    <ul className="space-y-2">
                                        {todayLunch?.menuItems && todayLunch.menuItems.length > 0 ? todayLunch.menuItems.map((item, idx) => (
                                            <li key={idx} className="text-sm font-medium text-[#334155]">{item.name}</li>
                                        )) : (
                                            <li className="text-sm text-slate-400 italic">Trống</li>
                                        )}
                                    </ul>
                                </div>
                                <div className="p-4 flex flex-col gap-3">
                                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wide">BỮA TỐI</h3>
                                    <ul className="space-y-2">
                                        {todayDinner?.menuItems && todayDinner.menuItems.length > 0 ? todayDinner.menuItems.map((item, idx) => (
                                            <li key={idx} className="text-sm font-medium text-[#334155]">{item.name}</li>
                                        )) : (
                                            <li className="text-sm text-slate-400 italic">Trống</li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* 3.2: THỰC ĐƠN NGÀY MAI */}
                        <div className="bg-white rounded-lg border border-[#e5e7eb] shadow-xs flex flex-col">
                            <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center gap-3">
                                <div className="w-8 h-8 rounded-md bg-orange-50 flex items-center justify-center">
                                    <CalendarIcon color="#f97316" />
                                </div>
                                <h2 className="text-base font-black text-[#E11D2E] uppercase tracking-wide">THỰC ĐƠN NGÀY MAI</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-[#f1f5f9]">
                                <div className="p-4 flex flex-col gap-3">
                                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wide">BỮA TRƯA</h3>
                                    <ul className="space-y-2">
                                        {tomorrowLunch?.menuItems && tomorrowLunch.menuItems.length > 0 ? tomorrowLunch.menuItems.map((item, idx) => (
                                            <li key={idx} className="text-sm font-medium text-[#334155]">{item.name}</li>
                                        )) : (
                                            <li className="text-sm text-slate-400 italic">Trống</li>
                                        )}
                                    </ul>
                                </div>
                                <div className="p-4 flex flex-col gap-3">
                                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-wide">BỮA TỐI</h3>
                                    <ul className="space-y-2">
                                        {tomorrowDinner?.menuItems && tomorrowDinner.menuItems.length > 0 ? tomorrowDinner.menuItems.map((item, idx) => (
                                            <li key={idx} className="text-sm font-medium text-[#334155]">{item.name}</li>
                                        )) : (
                                            <li className="text-sm text-slate-400 italic">Trống</li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN (32% approx) */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">

                        {/* 4.1: TÌNH HÌNH CHECK-IN */}
                        <div className="bg-white rounded-lg border border-[#e5e7eb] shadow-xs p-5 flex flex-col gap-4">
                            <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">TÌNH HÌNH CHECK-IN</h2>
                            <div className="flex justify-between items-end">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-bold text-[#E11D2E]">{totalCheckins}</span>
                                    <span className="text-xl font-bold text-slate-300">/ {totalRegistered}</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-bold text-emerald-500">{Math.round(progress)}%</div>
                                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">HOÀN THÀNH</div>
                                </div>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#E11D2E] rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>

                        {/* 4.2: LỊCH SỬ CHECK-IN */}
                        <div className="bg-white rounded-lg border border-[#e5e7eb] shadow-xs flex flex-col flex-1">
                            <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <HistoryIcon />
                                    <h2 className="text-sm font-bold text-[#1e293b] uppercase">LỊCH SỬ CHECK-IN</h2>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            </div>
                            <div className="flex flex-col">
                                <div className="grid grid-cols-12 bg-[#f8fafc] px-4 py-2 border-b border-[#f1f5f9]">
                                    <div className="col-span-5 text-[10px] font-bold text-slate-400 uppercase">NHÂN VIÊN</div>
                                    <div className="col-span-4 text-[10px] font-bold text-slate-400 uppercase text-center">MNV/LOẠI</div>
                                    <div className="col-span-3 text-[10px] font-bold text-slate-400 uppercase text-right">GIỜ</div>
                                </div>
                                <div className="divide-y divide-[#f1f5f9] overflow-y-auto max-h-[300px]">
                                    {recentHistory.length > 0 ? recentHistory.map((checkin, idx) => (
                                        <div key={idx} className="grid grid-cols-12 px-4 py-3 animate-in fade-in slide-in-from-right duration-500 text-xs font-black">
                                            <div className="col-span-5 text-[#334155] uppercase truncate pr-2">
                                                {checkin.employee?.fullName || checkin.guest?.fullName || 'Khách'}
                                            </div>
                                            <div className="col-span-4 text-center text-slate-400 uppercase">
                                                {checkin.employee?.employeeCode || 'Khách'}
                                            </div>
                                            <div className="col-span-3 text-right tabular-nums text-[#1e293b]">
                                                {format(new Date(checkin.checkinTime), 'HH:mm:ss')}
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="p-10 text-center opacity-20">
                                            <p className="text-xs font-bold uppercase tracking-widest">Đang chờ...</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 5: NGUYÊN LIỆU (Full Width) */}
                    <div className="col-span-12">
                        <div className="bg-white rounded-lg border border-[#e5e7eb] shadow-xs flex flex-col">
                            <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center gap-2">
                                <BoxIcon />
                                <h2 className="text-sm font-bold text-[#1e293b] uppercase">NGUYÊN LIỆU</h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-[#f1f5f9] p-2">
                                {/* Left half */}
                                <div className="p-2 overflow-x-auto">
                                    <table className="w-full text-left text-xs">
                                        <thead>
                                            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-[#f1f5f9]">
                                                <th className="py-2 px-1">TÊN NVL</th>
                                                <th className="py-2 px-1 text-center font-bold">SỐ LƯỢNG</th>
                                                <th className="py-2 px-1 text-right font-bold">ĐƠN GIÁ</th>
                                                <th className="py-2 px-1 text-right font-bold">THÀNH TIỀN</th>
                                            </tr>
                                        </thead>
                                        <tbody className="font-bold text-[#334155]">
                                            {leftIngredients.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="py-2.5 px-1 truncate max-w-[120px]">{item.name}</td>
                                                    <td className="py-2.5 px-1 text-center text-slate-400">{item.quantity} {item.unit}</td>
                                                    <td className="py-2.5 px-1 text-right text-slate-400">{item.unitPrice.toLocaleString()}</td>
                                                    <td className="py-2.5 px-1 text-right text-[#1e293b]">{item.totalPrice.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Right half */}
                                <div className="p-2 overflow-x-auto">
                                    <table className="w-full text-left text-xs">
                                        <thead>
                                            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-[#f1f5f9]">
                                                <th className="py-2 px-1">TÊN NVL</th>
                                                <th className="py-2 px-1 text-center font-bold">SỐ LƯỢNG</th>
                                                <th className="py-2 px-1 text-right font-bold">ĐƠN GIÁ</th>
                                                <th className="py-2 px-1 text-right font-bold">THÀNH TIỀN</th>
                                            </tr>
                                        </thead>
                                        <tbody className="font-bold text-[#334155]">
                                            {rightIngredients.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="py-2.5 px-1 truncate max-w-[120px]">{item.name}</td>
                                                    <td className="py-2.5 px-1 text-center text-slate-400">{item.quantity} {item.unit}</td>
                                                    <td className="py-2.5 px-1 text-right text-slate-400">{item.unitPrice.toLocaleString()}</td>
                                                    <td className="py-2.5 px-1 text-right text-[#1e293b]">{item.totalPrice.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex justify-end p-4 items-baseline gap-4 mt-2 mb-2">
                                <span className="text-sm font-bold text-[#E11D2E] uppercase">TỔNG CỘNG</span>
                                <span className="text-2xl font-bold text-[#E11D2E]">{totalCost.toLocaleString()} VND</span>
                            </div>

                            {/* 6: VERY BOTTOM ANNOUNCEMENT BAR */}
                            <div className="h-10 border-t border-[#e5e7eb] flex overflow-hidden">
                                <div className="bg-white flex items-center px-4 shrink-0">
                                    <span className="text-[10px] font-bold text-[#1e293b] uppercase tracking-[0.2em]">THÔNGBÁO</span>
                                </div>
                                <div className="flex-1 bg-[#E11D2E] flex items-center px-6 relative overflow-hidden">
                                    <div className="absolute inset-x-0 inset-y-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_#fff_0%,_transparent_100%)]"></div>
                                    <p className="whitespace-nowrap overflow-hidden text-ellipsis text-xs font-bold text-white z-10">
                                        Kính mời cán bộ công nhân viên thực hiện check-in đúng giờ để đảm bảo phục vụ tốt nhất.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
