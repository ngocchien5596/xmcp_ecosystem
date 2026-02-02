'use client';

import React from 'react';

// --- Inline Icons ---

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

const MOCK_MENU_ITEMS = [
    { id: 1, name: 'Gạo tấm thơm' },
];

// --- Component ---

export default function MealDetailMenuPage() {
    return (
        <React.Fragment>
            {/* Table Area (Simple Table) */}
            <div className="border border-gray-200 rounded-lg overflow-hidden mb-6 flex-1 flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                        <thead>
                            <tr className="bg-[#f9fafb] border-b border-gray-200">
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[80%]">TÊN MÓN</th>
                                <th className="py-3 px-4 text-right text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[20%]">HÀNH ĐỘNG</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_MENU_ITEMS.map((item) => (
                                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-[13px] font-medium text-gray-900">{item.name}</td>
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
            <div className="mt-auto">
                <button className="flex items-center gap-2 h-[36px] px-4 bg-white border border-gray-200 rounded-lg text-sm text-[#1e73d8] hover:bg-blue-50 font-medium transition-colors shadow-sm">
                    <PlusIcon />
                    Thêm dòng
                </button>
            </div>
        </React.Fragment>
    );
}
