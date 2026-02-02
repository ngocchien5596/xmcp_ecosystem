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

const MOCK_INGREDIENTS = [
    { id: 1, name: 'Gạo tấm thơm', quantity: '50', unit: 'Kg', price: '18,000', total: '900,000' },
    { id: 2, name: 'Thịt gà ta (nguyên con)', quantity: '25', unit: 'Kg', price: '120,000', total: '3,000,000' },
    { id: 3, name: 'Rau cải thìa', quantity: '15', unit: 'Kg', price: '12,000', total: '180,000' },
    { id: 4, name: 'Gia vị tổng hợp (Mắm, muối...)', quantity: '1', unit: 'Bộ', price: '50,000', total: '50,000' },
];

const totalCost = "4.130.000";

// --- Component ---

export default function MealDetailIngredientsPage() {
    return (
        <React.Fragment>
            {/* Table Area */}
            <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead>
                            <tr className="bg-[#f9fafb] border-b border-gray-200">
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[30%]">TÊN NGUYÊN LIỆU</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[10%]">SỐ LƯỢNG</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[10%]">ĐƠN VỊ</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[15%]">ĐƠN GIÁ (VND)</th>
                                <th className="py-3 px-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[20%]">THÀNH TIỀN (VND)</th>
                                <th className="py-3 px-4 text-right text-[11px] font-bold text-gray-500 uppercase tracking-wider w-[15%]">HÀNH ĐỘNG</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_INGREDIENTS.map((item) => (
                                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-[13px] font-medium text-gray-900">{item.name}</td>
                                    <td className="py-3 px-4 text-[13px] text-gray-900">{item.quantity}</td>
                                    <td className="py-3 px-4 text-[13px] text-gray-700">{item.unit}</td>
                                    <td className="py-3 px-4 text-[13px] text-gray-900 font-medium">{item.price}</td>
                                    <td className="py-3 px-4 text-[13px] font-bold text-gray-900">{item.total}</td>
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
            </div>

            {/* Bottom Actions */}
            <div className="mt-auto flex justify-between items-center">
                {/* Add Row Button */}
                <button className="flex items-center gap-2 h-[36px] px-4 bg-white border border-gray-200 rounded-lg text-sm text-[#1e73d8] hover:bg-blue-50 font-medium transition-colors shadow-sm">
                    <PlusIcon />
                    Thêm dòng
                </button>

                {/* Total Cost Box */}
                <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-2 bg-white shadow-sm">
                    <span className="text-[12px] font-medium text-gray-500 uppercase">TỔNG CHI PHÍ</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-[18px] font-bold text-[#1e73d8]">{totalCost}</span>
                        <span className="text-[12px] text-gray-500 font-medium">VND</span>
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
}
