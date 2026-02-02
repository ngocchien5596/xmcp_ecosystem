'use client';

import React from 'react';

// --- Inline Icons ---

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

// --- Mock Data ---

const MOCK_EMPLOYEES = [
    { id: 1, empCode: '480190', name: 'Bùi Ngọc Chiến', department: 'Phòng CNTT' },
    { id: 2, empCode: '480190', name: 'Bùi Ngọc Chiến', department: 'Phòng CNTT' },
];

// --- Component ---

export default function MealDetailRegisteredEmployeesPage() {
    return (
        <React.Fragment>
            {/* Search + Filter Row */}
            <div className="flex justify-between items-center mb-6">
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

            {/* Table Area */}
            <div className="border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col min-h-[400px]">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px]">
                        <thead>
                            <tr className="bg-[#f9fafb] border-b border-gray-200">
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[25%]">MÃ NHÂN VIÊN</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[35%]">HỌ TÊN</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[40%]">PHÒNG BAN</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_EMPLOYEES.map((emp) => (
                                <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3.5 px-4 text-[13px] font-bold text-gray-900">{emp.empCode}</td>
                                    <td className="py-3.5 px-4 text-[13px] font-bold text-gray-800">{emp.name}</td>
                                    <td className="py-3.5 px-4 text-[13px] text-gray-500">{emp.department}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Empty space below table rows to fill container */}
                <div className="flex-1 bg-white"></div>
            </div>

        </React.Fragment>
    );
}
