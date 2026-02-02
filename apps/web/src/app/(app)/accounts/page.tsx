'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAccounts } from '@/features/accounts';
import { useDepartments } from '@/features/system';

// Inline Icons
const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const PlusIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);

const FilterIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="12" y2="18" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const EditIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
);

const TrashIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

export default function AccountManagementContent() {
    const { data: accounts, isLoading: isLoadingAccounts } = useAccounts();
    const { data: departments } = useDepartments();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterDept, setFilterDept] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredAccounts = accounts?.filter(acc => {
        const matchesSearch = acc.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            acc.employeeCode.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = filterDept === 'all' || acc.department === filterDept;

        const matchesStatus = filterStatus === 'all' ||
            (filterStatus === 'active' && acc.isActive) ||
            (filterStatus === 'inactive' && !acc.isActive);

        return matchesSearch && matchesDept && matchesStatus;
    }) || [];

    if (isLoadingAccounts) {
        return <div className="p-8 text-center text-gray-500">Đang tải danh sách tài khoản...</div>;
    }

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-7 py-6">
            {/* 2) TOP ACTION ROW */}
            <div className="flex justify-end items-center gap-4 mb-4">
                {/* Search Input */}
                <div className="relative w-[300px]">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <SearchIcon />
                    </div>
                    <input
                        type="text"
                        placeholder="Tìm tên hoặc MNV..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full h-10 pl-10 pr-4 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Primary Button */}
                <Link
                    href="/accounts/create"
                    className="h-10 px-4 bg-[#1e73d8] hover:bg-blue-700 text-white font-medium text-[15px] rounded-lg flex items-center gap-2 transition-colors duration-200"
                >
                    <div className="bg-white/20 rounded-full p-0.5">
                        <PlusIcon />
                    </div>
                    Thêm mới
                </Link>
            </div>

            {/* 3) FILTER BAR */}
            <div className="bg-white rounded-[10px] border border-gray-200 p-4 mb-5 flex items-center">
                <div className="flex items-center gap-2 mr-6">
                    <FilterIcon />
                    <span className="text-[15px] font-medium text-gray-700">Bộ lọc:</span>
                </div>

                <div className="flex items-center gap-4">
                    {/* Select Department */}
                    <div className="relative">
                        <select
                            value={filterDept}
                            onChange={(e) => setFilterDept(e.target.value)}
                            className="appearance-none h-10 pl-3 pr-10 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 min-w-[200px] focus:outline-none focus:border-blue-500 cursor-pointer"
                        >
                            <option value="all">Tất cả phòng ban</option>
                            {departments?.map((dept) => (
                                <option key={dept.id} value={dept.name}>{dept.name}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <ChevronDownIcon />
                        </div>
                    </div>

                    {/* Select Status */}
                    <div className="relative">
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="appearance-none h-10 pl-3 pr-10 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 min-w-[200px] focus:outline-none focus:border-blue-500 cursor-pointer"
                        >
                            <option value="all">Tất cả trạng thái</option>
                            <option value="active">Hoạt động</option>
                            <option value="inactive">Ngưng hoạt động</option>
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <ChevronDownIcon />
                        </div>
                    </div>
                </div>
            </div>

            {/* 4) TABLE CONTAINER */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">MÃ NHÂN VIÊN</th>
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">HỌ TÊN</th>
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">PHÒNG BAN</th>
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">NGÀY TẠO</th>
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">TRẠNG THÁI</th>
                            <th className="py-4 px-6 text-xs font-bold text-gray-900 uppercase tracking-wider">HÀNH ĐỘNG</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {filteredAccounts.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="py-8 text-center text-gray-500">
                                    Không tìm thấy dữ liệu
                                </td>
                            </tr>
                        ) : (
                            filteredAccounts.map((account) => (
                                <tr key={account.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 text-[15px] font-medium text-gray-900">{account.employeeCode}</td>
                                    <td className="py-4 px-6 text-[15px] text-gray-900">{account.fullName}</td>
                                    <td className="py-4 px-6 text-[15px] font-medium text-gray-900">{account.department}</td>
                                    <td className="py-4 px-6 text-[15px] text-gray-900">
                                        {new Date(account.createdAt).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="py-4 px-6">
                                        {account.isActive ? (
                                            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#dcfce7] text-[#166534] text-[13px] font-medium">
                                                Hoạt động
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#f3f4f6] text-[#4b5563] text-[13px] font-medium">
                                                Ngưng hoạt động
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <button className="text-gray-500 hover:text-blue-600 transition-colors" title="Sửa">
                                                <EditIcon />
                                            </button>
                                            <button className="text-gray-500 hover:text-red-500 transition-colors" title="Xóa">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
