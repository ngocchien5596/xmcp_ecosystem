'use client';

import React from 'react';

// --- Inline Icons ---

const CalendarIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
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

const PlusCircleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const EyeIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const PencilIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const MoreVerticalIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
        <circle cx="12" cy="12" r="1" />
        <circle cx="12" cy="5" r="1" />
        <circle cx="12" cy="19" r="1" />
    </svg>
);

// --- Mock Data ---

const MOCK_MEALS = [
    {
        id: 1,
        date: '28/01/2026',
        weekday: 'Thứ Ba',
        meal: 'Bữa tối',
        menu: 'Cơm trắng, Cá kho, Cải xoong luộc, Thịt rán, Nước luộc rau',
        status: 'Nháp',
        statusColor: 'text-orange-500',
        statusDotColor: 'bg-orange-500',
        count: '100/120',
        actions: ['kebab', 'eye', 'pencil']
    },
    {
        id: 2,
        date: '28/01/2026',
        weekday: 'Thứ Ba',
        meal: 'Bữa trưa',
        menu: 'Cơm trắng, Cá kho, Cải xoong luộc, Thịt rán, Nước luộc rau',
        status: 'Đang diễn ra',
        statusColor: 'text-green-600',
        statusDotColor: 'bg-green-600',
        count: '100/120',
        actions: ['eye']
    },
    {
        id: 3,
        date: '27/01/2026',
        weekday: 'Thứ Hai',
        meal: 'Bữa tối',
        menu: 'Cơm trắng, Cá kho, Cải xoong luộc, Thịt rán, Nước luộc rau',
        status: 'Đã kết thúc',
        statusColor: 'text-gray-500',
        statusDotColor: 'bg-gray-500',
        count: '118/120',
        actions: []
    },
    {
        id: 4,
        date: '27/01/2026',
        weekday: 'Thứ Hai',
        meal: 'Bữa trưa',
        menu: 'Cơm trắng, Cá kho, Cải xoong luộc, Thịt rán, Nước luộc rau',
        status: 'Đã kết thúc',
        statusColor: 'text-gray-500',
        statusDotColor: 'bg-gray-500',
        count: '120/120',
        actions: []
    }
];

// --- Component ---

export default function MealManagementListContent() {
    return (
        <div className="w-full min-h-screen bg-[#f8fafc] pt-[20px] px-[28px]">

            {/* Top Controls Row */}
            <div className="flex justify-between items-center mb-[18px]">

                {/* Date Picker Button */}
                <button className="flex items-center gap-2 h-9 px-4 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                    <CalendarIcon />
                    <span className="font-medium text-[13px]">Chọn ngày</span>
                    <ChevronDownIcon />
                </button>

                {/* Add New Button */}
                <button className="flex items-center gap-2 h-9 px-4 bg-[#1e73d8] hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                    <PlusCircleIcon />
                    Thêm mới
                </button>

            </div>

            {/* Table Container */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] overflow-hidden min-h-[600px] flex flex-col">
                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[1000px]">
                        <thead>
                            <tr className="bg-[#f9fafb] border-b border-gray-200">
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[120px]">
                                    NGÀY
                                </th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[100px]">
                                    BỮA
                                </th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                    THỰC ĐƠN
                                </th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[140px]">
                                    TRẠNG THÁI
                                </th>
                                <th className="py-3 px-4 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[140px]">
                                    ĐÃ ĂN/ĐĂNG KÝ
                                </th>
                                <th className="py-3 px-4 text-right text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[120px]">
                                    HÀNH ĐỘNG
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_MEALS.map((meal) => (
                                <tr key={meal.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    {/* Date */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex flex-col">
                                            <span className="text-[13px] font-bold text-gray-900 leading-tight">{meal.date}</span>
                                            <span className="text-[12px] text-gray-500 mt-0.5">{meal.weekday}</span>
                                        </div>
                                    </td>

                                    {/* Meal Type */}
                                    <td className="py-3.5 px-4">
                                        <span className="text-[13px] font-semibold text-gray-900">{meal.meal}</span>
                                    </td>

                                    {/* Menu */}
                                    <td className="py-3.5 px-4">
                                        <span className="text-[13px] font-medium text-gray-900 line-clamp-2">{meal.menu}</span>
                                    </td>

                                    {/* Status */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-1.5">
                                            <div className={`w-1.5 h-1.5 rounded-full ${meal.statusDotColor}`}></div>
                                            <span className={`text-[12px] font-bold ${meal.statusColor}`}>{meal.status}</span>
                                        </div>
                                    </td>

                                    {/* Count */}
                                    <td className="py-3.5 px-4 text-center">
                                        <span className="text-[13px] font-bold text-gray-900">{meal.count}</span>
                                    </td>

                                    {/* Actions */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex justify-end items-center gap-2">

                                            {meal.actions.includes('eye') && <EyeIcon />}
                                            {meal.actions.includes('pencil') && <PencilIcon />}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
