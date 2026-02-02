'use client';

import React from 'react';

// --- Inline Icons ---

const CalendarIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);

const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const FilterIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700">
        <line x1="4" y1="21" x2="4" y2="14" />
        <line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" />
        <line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

// --- Mock Data ---

const MOCK_REPORTS = [
    { id: 1, empCode: '480190', name: 'Bùi Ngọc Chiến', department: 'P.CNTT', meals: 21, skipped: 2, total: '575,000' },
    { id: 2, empCode: '214512', name: 'Trần Hải Sơn', department: 'P.CNTT', meals: 22, skipped: 0, total: '550,000' },
];

const totalMeals = "1,500";
const totalAmount = "37,500,000";

// --- Component ---

export default function ReportContent() {
    return (
        <div className="w-full min-h-screen bg-[#f8fafc] pt-[20px] px-[28px] space-y-6">

            {/* Top Filter Bar */}
            <div className="flex justify-center">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-4 py-2 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <label className="text-[13px] text-gray-500 font-medium">Từ ngày</label>
                        <div className="relative">
                            <input
                                type="text"
                                value="01/01/2026"
                                readOnly
                                className="w-[140px] h-[34px] pl-3 pr-9 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 text-center"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <CalendarIcon />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="text-[13px] text-gray-500 font-medium">Đến ngày</label>
                        <div className="relative">
                            <input
                                type="text"
                                value="30/01/2026"
                                readOnly
                                className="w-[140px] h-[34px] pl-3 pr-9 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 text-center"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <CalendarIcon />
                            </div>
                        </div>
                    </div>
                    <button className="h-[34px] px-4 bg-[#1e73d8] hover:bg-blue-700 text-white text-[13px] font-bold rounded-lg transition-colors shadow-sm">
                        Tạo báo cáo
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="flex justify-center gap-6">
                {/* Total Meals Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 w-[240px] h-[90px] relative overflow-hidden flex flex-col justify-center items-center">
                    <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-[#10b981] rounded-r-lg"></div>
                    <span className="text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">TỔNG SUẤT</span>
                    <span className="text-[28px] font-bold text-gray-900">{totalMeals}</span>
                </div>

                {/* Total Amount Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 w-[240px] h-[90px] relative overflow-hidden flex flex-col justify-center items-center">
                    <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-[#1e73d8] rounded-r-lg"></div>
                    <span className="text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">TỔNG TIỀN</span>
                    <span className="text-[28px] font-bold text-gray-900">{totalAmount}</span>
                </div>
            </div>

            {/* Main Content Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 min-h-[500px] flex flex-col">

                {/* Search & Export Row */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        {/* Search Input */}
                        <div className="relative w-[360px]">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Tìm kiếm theo tên hoặc mã nhân viên..."
                                className="block w-full h-[36px] pl-10 pr-3 border border-gray-200 rounded-lg bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        {/* Filter Button */}
                        <button className="flex items-center gap-2 h-[36px] px-4 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                            <FilterIcon />
                            Chọn filter
                        </button>
                    </div>

                    {/* Export Button */}
                    <button className="flex items-center gap-2 h-[36px] px-4 bg-[#1e73d8] hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm">
                        <DownloadIcon />
                        Xuất excel
                    </button>
                </div>

                {/* Report Table */}
                <div className="border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px]">
                            <thead>
                                <tr className="bg-[#f9fafb] border-b border-gray-200">
                                    <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[15%]">MÃ NHÂN VIÊN</th>
                                    <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[25%]">HỌ TÊN</th>
                                    <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[20%]">PHÒNG BAN</th>
                                    <th className="py-3 px-4 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[10%]">SỐ BỮA ĂN</th>
                                    <th className="py-3 px-4 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[10%]">SỐ BỮA BỎ</th>
                                    <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[20%] pl-8">TỔNG TIỀN (VND)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_REPORTS.map((item) => (
                                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-3.5 px-4 text-[13px] font-medium text-gray-900">{item.empCode}</td>
                                        <td className="py-3.5 px-4 text-[13px] font-bold text-gray-900">{item.name}</td>
                                        <td className="py-3.5 px-4 text-[13px] text-gray-600">{item.department}</td>
                                        <td className="py-3.5 px-4 text-center text-[13px] font-medium text-gray-900">{item.meals}</td>
                                        <td className={`py-3.5 px-4 text-center text-[13px] font-bold ${item.skipped > 0 ? 'text-red-500' : 'text-gray-900'}`}>{item.skipped}</td>
                                        <td className="py-3.5 px-4 text-[13px] font-medium text-gray-900 pl-8">{item.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Empty space filler */}
                    <div className="flex-1 bg-white"></div>
                </div>

            </div>
        </div>
    );
}
