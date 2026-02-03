'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useAccounts, useDeleteAccount } from '@/features/accounts';
import { useDepartments } from '@/features/system';
import { ConfirmDialog } from '@/components/ui';
import { formatDateTime } from '@/lib/utils/date';
import {
    Users,
    Search,
    Plus,
    Filter,
    ChevronDown,
    Edit,
    Trash2,
    FileUp,
    Loader2,
    Building2,
    ShieldCheck,
    Briefcase
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export default function AccountManagementContent() {
    const { data: accounts, isLoading: isLoadingAccounts } = useAccounts();
    const { data: departments } = useDepartments();
    const deleteAccount = useDeleteAccount();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterDept, setFilterDept] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    // Confirm Modal State
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [confirmName, setConfirmName] = useState<string>('');

    const handleDeleteClick = (id: string, name: string) => {
        setConfirmId(id);
        setConfirmName(name);
    };

    const handleConfirmDelete = async () => {
        if (!confirmId) return;
        try {
            await deleteAccount.mutateAsync(confirmId);
            toast.success('Xóa tài khoản thành công!');
        } catch (err: any) {
            const msg = err.response?.data?.error?.message || err.message || 'Lỗi không xác định';
            toast.error(`Lỗi khi xóa: ${msg}`);
        } finally {
            setConfirmId(null);
        }
    };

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
        return (
            <div className="w-full min-h-[400px] flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                <p className="text-sm font-bold text-slate-400">Đang tải danh sách tài khoản...</p>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-4 pb-12 animate-in fade-in duration-500">
            <div className="max-w-[1280px] mx-auto pt-6">

                {/* 1. Header & Actions */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-200">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 leading-none">Quản lý tài khoản</h1>
                            <p className="text-sm text-slate-500 mt-1.5 font-medium">Danh sách nhân viên và quyền truy cập hệ thống</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <Link
                            href="/accounts/import"
                            className="h-10 px-4 flex items-center gap-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm active:scale-95"
                        >
                            <FileUp className="w-4 h-4" />
                            Nhập Excel
                        </Link>
                        <Link
                            href="/accounts/create"
                            className="h-10 px-4 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-blue-200 active:scale-95"
                        >
                            <Plus className="w-4 h-4" />
                            Thêm mới
                        </Link>
                    </div>
                </div>

                {/* 2. Filter Bar */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
                    <div className="lg:col-span-4 relative group">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                            <Search className="w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            placeholder="Tìm tên hoặc MNV..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full h-11 pl-10 pr-4 bg-white border border-slate-100 rounded-2xl text-[15px] font-medium text-slate-900 shadow-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500/50 transition-all"
                        />
                    </div>

                    <div className="lg:col-span-8 flex flex-wrap lg:flex-nowrap items-center gap-3">
                        <div className="flex-1 min-w-[180px] relative">
                            <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                                <Building2 className="w-4 h-4" />
                            </div>
                            <select
                                value={filterDept}
                                onChange={(e) => setFilterDept(e.target.value)}
                                className="w-full h-11 pl-10 pr-10 bg-white border border-slate-100 rounded-2xl text-[14px] font-bold text-slate-700 shadow-sm focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                            >
                                <option value="all">Tất cả phòng ban</option>
                                {departments?.map((dept) => (
                                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>

                        <div className="flex-1 min-w-[180px] relative">
                            <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                                <ShieldCheck className="w-4 h-4" />
                            </div>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full h-11 pl-10 pr-10 bg-white border border-slate-100 rounded-2xl text-[14px] font-bold text-slate-700 shadow-sm focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                            >
                                <option value="all">Tất cả trạng thái</option>
                                <option value="active">Hoạt động</option>
                                <option value="inactive">Ngưng hoạt động</option>
                            </select>
                            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>

                        <div className="px-4 h-11 bg-slate-100/50 border border-slate-100 rounded-2xl flex items-center gap-3 shrink-0">
                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Tổng cộng</span>
                            <span className="text-[15px] font-black text-blue-600">{filteredAccounts.length}</span>
                        </div>
                    </div>
                </div>

                {/* 3. Table Container */}
                <div className="bg-white rounded-[24px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-100">
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Mã NV</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Họ tên nhân viên</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Phòng ban</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Vai trò</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Ngày tạo</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Trạng thái</th>
                                    <th className="py-4 px-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredAccounts.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="py-12 text-center text-slate-400 font-bold">
                                            Không có dữ liệu phù hợp
                                        </td>
                                    </tr>
                                ) : (
                                    filteredAccounts.map((account) => (
                                        <tr key={account.id} className="group hover:bg-blue-50/50 transition-colors">
                                            <td className="py-4 px-6">
                                                <span className="text-sm font-black font-mono text-slate-500 tracking-wider">
                                                    {account.employeeCode}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500 border border-slate-200">
                                                        {account.fullName.split(' ').pop()?.substring(0, 1)}
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                        {account.fullName}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <Building2 className="w-3.5 h-3.5 text-slate-300" />
                                                    <span className="text-sm font-medium text-slate-600">
                                                        {account.department}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                {account.role === 'ADMIN_SYSTEM' ? (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-wider">
                                                        System Admin
                                                    </span>
                                                ) : account.role === 'ADMIN_KITCHEN' ? (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black bg-amber-50 text-amber-600 border border-amber-100 uppercase tracking-wider">
                                                        Kitchen Admin
                                                    </span>
                                                ) : account.role === 'HR' ? (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-wider">
                                                        HR Manager
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black bg-slate-100 text-slate-500 border border-slate-200 uppercase tracking-wider">
                                                        Employee
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-[13px] font-medium text-slate-400">
                                                    {formatDateTime(account.createdAt)}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-center">
                                                {account.isActive ? (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-black uppercase tracking-wider border border-emerald-100">
                                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                                        Active
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-400 text-[11px] font-black uppercase tracking-wider border border-slate-200">
                                                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                                                        Inactive
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                                    <Link
                                                        href={`/accounts/${account.id}/edit`}
                                                        className="p-2 hover:bg-blue-50 rounded-xl text-slate-400 hover:text-blue-600 transition-colors"
                                                        title="Chỉnh sửa"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDeleteClick(account.id, account.fullName)}
                                                        className="p-2 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-600 transition-colors"
                                                        title="Xóa tài khoản"
                                                        disabled={deleteAccount.isPending}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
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

            </div>

            <ConfirmDialog
                isOpen={!!confirmId}
                onClose={() => setConfirmId(null)}
                onConfirm={handleConfirmDelete}
                isLoading={deleteAccount.isPending}
                title="Xác nhận xóa tài khoản"
                description={`Bạn có chắc chắn muốn xóa tài khoản của "${confirmName}"? Hành động này không thể hoàn tác và toàn bộ dữ liệu sẽ bị loại bỏ.`}
                confirmText="Xác nhận xóa"
                cancelText="Hủy bỏ"
                type="danger"
            />
        </div>
    );
}
