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

const QRIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
    </svg>
);

const PencilIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 hover:text-blue-600 transition-colors cursor-pointer">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const TrashIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 hover:text-red-600 transition-colors cursor-pointer">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

const PlusIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);

// --- Mock Data ---

const MOCK_GUESTS = [
    { id: 1, name: 'Bùi Ngọc Chiến', note: 'NV CNPN ra công tác tại NMC' },
    { id: 2, name: 'Bùi Ngọc Chiến', note: 'Thầy giáo đến dạy ATVSLĐ' },
];

// --- Component ---

export default function MealDetailGuestsPage() {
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
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[25%]">HỌ TÊN</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[45%]">GHI CHÚ</th>
                                <th className="py-3 px-4 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[10%]">MÃ QR</th>
                                <th className="py-3 px-4 text-right text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[20%]">HÀNH ĐỘNG</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_GUESTS.map((guest) => (
                                <tr key={guest.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-[13px] font-bold text-gray-900">{guest.name}</td>
                                    <td className="py-3 px-4 text-[13px] text-gray-800">{guest.note}</td>
                                    <td className="py-3 px-4 text-center">
                                        <div className="inline-flex justify-center items-center">
                                            <QRIcon />
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex justify-end items-center gap-3">
                                            <PencilIcon />
                                            <TrashIcon />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Empty space below table rows to fill container */}
                <div className="flex-1 bg-white"></div>
            </div>

            {/* Bottom - Add Row Button */}
            <div className="mt-auto pt-6">
                <button className="flex items-center gap-2 h-[36px] px-4 bg-white border border-gray-200 rounded-lg text-sm text-[#1e73d8] hover:bg-blue-50 font-medium transition-colors shadow-sm">
                    <PlusIcon />
                    Thêm khách
                </button>
            </div>

        </React.Fragment>
    );
}
