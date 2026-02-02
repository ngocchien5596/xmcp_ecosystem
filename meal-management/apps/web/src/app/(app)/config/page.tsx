'use client';

import React from 'react';

// --- Inline SVGs ---

const DollarIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

const ClockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const SmallClockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const BuildingListIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M8 10h.01" />
        <path d="M16 10h.01" />
        <path d="M8 14h.01" />
        <path d="M16 14h.01" />
    </svg>
);

const BriefcaseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

const PlusCircleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const EditIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

// --- Mock Data ---

const DEPARTMENTS = [
    { code: 'IT01', name: 'P. Công nghệ thông tin' },
    { code: 'KT02', name: 'P. Kế toán' },
    { code: 'NS03', name: 'P. Nhân sự' },
];

const ROLES = [
    { code: 'GD', name: 'Giám đốc' },
    { code: 'TP', name: 'Trưởng phòng' },
    { code: 'NV', name: 'Nhân viên' },
];

// --- Component ---

export default function SystemConfigContent() {
    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-7 py-6">

            {/* 2) PAGE TITLE BLOCK */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Cấu hình hệ thống</h1>
                <p className="text-[15px] text-gray-500">Quản lý các thiết lập chung cho toàn hệ thống suất ăn</p>
            </div>

            {/* 3) TOP ROW: TWO CONFIG CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-7">

                {/* CARD A: Tiền ăn 1 bữa */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm p-5 relative flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                            <DollarIcon />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Tiền ăn 1 bữa</h2>
                    </div>

                    <p className="text-[15px] text-gray-500 mb-5 leading-relaxed">
                        Thiết lập đơn giá cho mỗi suất ăn. Giá này sẽ được áp dụng cho tất cả các bữa ăn đăng ký mới.
                    </p>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Đơn giá (VND)</label>
                        <div className="relative">
                            <input
                                type="text"
                                defaultValue="35000"
                                className="w-full h-11 pl-4 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 text-sm">
                                VND
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto flex justify-end">
                        <button className="px-4 py-2 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                            Lưu thay đổi
                        </button>
                    </div>
                </div>

                {/* CARD B: Giờ chốt đăng ký */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm p-5 relative flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                            <ClockIcon />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Giờ chốt đăng ký</h2>
                    </div>

                    <p className="text-[15px] text-gray-500 mb-5 leading-relaxed">
                        Thiết lập thời gian hết hạn đăng ký suất ăn cho ngày hôm sau. Sau giờ này, nhân viên không thể đăng ký hoặc hủy.
                    </p>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Thời gian chốt hằng ngày</label>
                        <div className="relative">
                            <input
                                type="text"
                                defaultValue="04:00 PM"
                                className="w-full h-11 pl-4 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all pointer-events-none" // pointer-events-none just for demo visual matching
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <SmallClockIcon />
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto flex justify-end">
                        <button className="px-4 py-2 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                            Lưu thay đổi
                        </button>
                    </div>
                </div>

            </div>

            {/* 4) BOTTOM ROW: TWO TABLE CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

                {/* TABLE CARD LEFT: Phòng ban */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                                <BuildingListIcon />
                            </div>
                            <h3 className="text-[17px] font-bold text-gray-900">Phòng ban</h3>
                        </div>
                        <button className="flex items-center gap-1.5 text-[#2563eb] hover:text-blue-700 transition-colors text-sm font-semibold">
                            < PlusCircleIcon />
                            Thêm mới
                        </button>
                    </div>

                    <div className="flex-1">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f9fafb] border-b border-gray-100">
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-[100px]">MÃ PB</th>
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">TÊN PHÒNG BAN</th>
                                    <th className="py-3 px-5 w-[100px]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {DEPARTMENTS.map((dept, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 px-5 text-[15px] font-semibold text-gray-900">{dept.code}</td>
                                        <td className="py-4 px-5 text-[15px] text-gray-600">{dept.name}</td>
                                        <td className="py-4 px-5 flex justify-end gap-3">
                                            <button className="text-gray-400 hover:text-blue-600 transition-colors"><EditIcon /></button>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* TABLE CARD RIGHT: Chức vụ */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                                <BriefcaseIcon />
                            </div>
                            <h3 className="text-[17px] font-bold text-gray-900">Chức vụ</h3>
                        </div>
                        <button className="flex items-center gap-1.5 text-[#2563eb] hover:text-blue-700 transition-colors text-sm font-semibold">
                            < PlusCircleIcon />
                            Thêm mới
                        </button>
                    </div>

                    <div className="flex-1">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f9fafb] border-b border-gray-100">
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-[100px]">MÃ CV</th>
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">TÊN CHỨC VỤ</th>
                                    <th className="py-3 px-5 w-[100px]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {ROLES.map((role, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 px-5 text-[15px] font-semibold text-gray-900">{role.code}</td>
                                        <td className="py-4 px-5 text-[15px] text-gray-600">{role.name}</td>
                                        <td className="py-4 px-5 flex justify-end gap-3">
                                            <button className="text-gray-400 hover:text-blue-600 transition-colors"><EditIcon /></button>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
