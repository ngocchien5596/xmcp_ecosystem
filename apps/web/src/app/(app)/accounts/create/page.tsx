'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useCreateAccount } from '@/features/accounts';
import { useDepartments, usePositions } from '@/features/system';

// Inline Icons
const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
    </svg>
);

const UserIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

const BadgeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.74z" />
    </svg>
);

const LockIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

export default function CreateAccountContent() {
    const router = useRouter();
    const createAccount = useCreateAccount();
    const { data: departments } = useDepartments();
    const { data: positions } = usePositions();

    const [formData, setFormData] = useState({
        fullName: '',
        employeeCode: '',
        email: '',
        departmentId: '',
        positionId: '',
        role: 'EMPLOYEE',
        password: '',
    });

    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await createAccount.mutateAsync({
                ...formData,
                email: formData.email || undefined,
                password: formData.password || undefined,
            });
            toast.success('Tạo tài khoản thành công!');
            router.push('/accounts');
        } catch (err: any) {
            console.error(err);
            const msg = err.response?.data?.error?.message || err.message || 'Lỗi không xác định';
            setError(msg);
            toast.error(`Không thể tạo tài khoản: ${msg}`);
        }
    };

    const isSubmitting = createAccount.isPending;

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-7 py-6">

            {/* 2) PAGE HEADER */}
            <div className="flex items-center gap-4 mb-8">
                <Link href="/accounts" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                    <ArrowLeftIcon />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Cấp tài khoản mới</h1>
                    <p className="text-[15px] text-gray-500">Tạo tài khoản cho nhân viên mới vào hệ thống</p>
                </div>
            </div>

            {/* 3) MAIN FORM */}
            <div className="max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                    {/* Form Header */}
                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-900">Thông tin nhân viên</h2>
                        <p className="text-sm text-gray-500 mt-1">Vui lòng điền đầy đủ các thông tin bắt buộc (*)</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="px-8 pt-6">
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                                <span className="block sm:inline">{error}</span>
                            </div>
                        </div>
                    )}

                    <div className="p-8 space-y-8">
                        {/* Section 1: Basic Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Họ và tên <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <UserIcon />
                                    </div>
                                    <input
                                        type="text"
                                        name="fullName"
                                        required
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className="block w-full h-11 pl-10 pr-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                                        placeholder="Nhập họ tên nhân viên"
                                    />
                                </div>
                            </div>

                            {/* Employee Code */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Mã nhân viên <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <BadgeIcon />
                                    </div>
                                    <input
                                        type="text"
                                        name="employeeCode"
                                        required
                                        value={formData.employeeCode}
                                        onChange={handleChange}
                                        className="block w-full h-11 pl-10 pr-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                                        placeholder="VD: NV001"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700">Email</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <MailIcon />
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="block w-full h-11 pl-10 pr-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                                        placeholder="example@company.com"
                                    />
                                </div>
                            </div>

                        </div>

                        <hr className="border-gray-100" />

                        {/* Section 2: Organization */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Department */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Phòng ban <span className="text-red-500">*</span></label>
                                <select
                                    name="departmentId"
                                    required
                                    value={formData.departmentId}
                                    onChange={handleChange}
                                    className="block w-full h-11 px-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white cursor-pointer"
                                >
                                    <option value="">Chọn phòng ban</option>
                                    {departments?.map(dept => (
                                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Position */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Chức vụ <span className="text-red-500">*</span></label>
                                <select
                                    name="positionId"
                                    required
                                    value={formData.positionId}
                                    onChange={handleChange}
                                    className="block w-full h-11 px-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white cursor-pointer"
                                    disabled={!formData.departmentId}
                                >
                                    <option value="">Chọn chức vụ</option>
                                    {positions?.map(pos => (
                                        <option key={pos.id} value={pos.id}>{pos.name}</option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        <hr className="border-gray-100" />

                        {/* Section 3: Account Setting */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Role */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Vai trò hệ thống</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="block w-full h-11 px-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white cursor-pointer"
                                >
                                    <option value="EMPLOYEE">Nhân viên (Mặc định)</option>
                                    <option value="ADMIN_SYSTEM">Quản trị hệ thống</option>
                                    <option value="ADMIN_KITCHEN">Quản lý bếp</option>
                                    <option value="HR">Nhân sự (HR)</option>
                                </select>
                            </div>

                            {/* Password (Optional) */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">Mật khẩu khởi tạo</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <LockIcon />
                                    </div>
                                    <input
                                        type="text"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="block w-full h-11 pl-10 pr-3 border border-gray-200 rounded-lg text-[15px] text-gray-900 focus:outline-none focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                                        placeholder="Mặc định: 123456"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Để trống nếu muốn sử dụng mật khẩu mặc định.</p>
                            </div>

                        </div>

                    </div>

                    {/* Form Footer */}
                    <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-4">
                        <Link
                            href="/accounts"
                            className="px-6 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold rounded-lg transition-colors shadow-sm text-sm"
                        >
                            Hủy bỏ
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-sm text-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Đang xử lý...' : 'Xác nhận cấp tài khoản'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
