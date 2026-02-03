'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '@/features/auth/api';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

// --- Icons ---
const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

const LockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const EyeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
);

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

// --- Component ---

export default function ChangePasswordContent() {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [isLoading, setIsLoading] = useState(false);

    const toggleShow = (key: keyof typeof showPasswords) => {
        setShowPasswords(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Password validation logic
    const checks = {
        length: formData.newPassword.length >= 6 && formData.newPassword.length <= 12,
        hasLetter: /[a-zA-Z]/.test(formData.newPassword),
        hasNumber: /[0-9]/.test(formData.newPassword),
        hasSpecial: /[!@#$%^&*]/.test(formData.newPassword),
        match: formData.newPassword === formData.confirmPassword && formData.newPassword !== '',
    };

    const isStrong = checks.length && checks.hasLetter && checks.hasNumber && checks.hasSpecial;
    const isValid = isStrong && checks.match;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isValid) {
            toast.error('Vui lòng đảm bảo mật khẩu mới đáp ứng tất cả yêu cầu');
            return;
        }

        setIsLoading(true);
        try {
            await authApi.changePassword(formData.currentPassword, formData.newPassword);
            toast.success('Đổi mật khẩu thành công! ✨');
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error: any) {
            const msg = error?.error?.message || error?.message || 'Có lỗi xảy ra, vui lòng thử lại';
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full min-h-[calc(100vh-80px)] bg-slate-50/50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-[500px] animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Header Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 mb-4 transition-transform duration-500 hover:rotate-6">
                        <ShieldIcon />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Đổi mật khẩu bảo mật</h1>
                    <p className="mt-2 text-[15px] text-slate-500 max-w-[320px] mx-auto leading-relaxed">
                        Hãy tạo một mật khẩu mạnh để bảo vệ tài khoản của bạn khỏi rủi ro.
                    </p>
                </div>

                {/* Card Container */}
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                    <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-7">

                        {/* Current Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Mật khẩu hiện tại</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                                    <LockIcon />
                                </div>
                                <input
                                    name="currentPassword"
                                    type={showPasswords.current ? "text" : "password"}
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="block w-full h-12 pl-11 pr-12 bg-slate-50 border border-slate-200 rounded-2xl text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 focus:bg-white transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => toggleShow('current')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPasswords.current ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
                            <div className="relative flex justify-center"><span className="bg-white px-2 text-[11px] font-bold text-slate-300 uppercase tracking-widest leading-none">Mật khẩu mới</span></div>
                        </div>

                        {/* New Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Mật khẩu mới</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                                    <LockIcon />
                                </div>
                                <input
                                    name="newPassword"
                                    type={showPasswords.new ? "text" : "password"}
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tạo mật khẩu mạnh"
                                    className="block w-full h-12 pl-11 pr-12 bg-slate-50 border border-slate-200 rounded-2xl text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 focus:bg-white transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => toggleShow('new')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPasswords.new ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>

                            {/* Strength indicators */}
                            <div className="pt-2 grid grid-cols-2 gap-y-2 gap-x-4 pl-1">
                                <div className={cn("flex items-center gap-2 text-[12px] transition-colors", checks.length ? "text-emerald-600 font-medium" : "text-slate-400")}>
                                    <div className={cn("w-4 h-4 rounded-full flex items-center justify-center", checks.length ? "bg-emerald-100" : "bg-slate-100")}>
                                        <CheckIcon />
                                    </div>
                                    6-12 ký tự
                                </div>
                                <div className={cn("flex items-center gap-2 text-[12px] transition-colors", checks.hasLetter ? "text-emerald-600 font-medium" : "text-slate-400")}>
                                    <div className={cn("w-4 h-4 rounded-full flex items-center justify-center", checks.hasLetter ? "bg-emerald-100" : "bg-slate-100")}>
                                        <CheckIcon />
                                    </div>
                                    Chứa chữ cái
                                </div>
                                <div className={cn("flex items-center gap-2 text-[12px] transition-colors", checks.hasNumber ? "text-emerald-600 font-medium" : "text-slate-400")}>
                                    <div className={cn("w-4 h-4 rounded-full flex items-center justify-center", checks.hasNumber ? "bg-emerald-100" : "bg-slate-100")}>
                                        <CheckIcon />
                                    </div>
                                    Chứa con số
                                </div>
                                <div className={cn("flex items-center gap-2 text-[12px] transition-colors", checks.hasSpecial ? "text-emerald-600 font-medium" : "text-slate-400")}>
                                    <div className={cn("w-4 h-4 rounded-full flex items-center justify-center", checks.hasSpecial ? "bg-emerald-100" : "bg-slate-100")}>
                                        <CheckIcon />
                                    </div>
                                    Ký tự đặc biệt (!@#)
                                </div>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Xác nhận mật khẩu mới</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                                    <LockIcon />
                                </div>
                                <input
                                    name="confirmPassword"
                                    type={showPasswords.confirm ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    placeholder="Nhập lại mật khẩu"
                                    className={cn(
                                        "block w-full h-12 pl-11 pr-12 bg-slate-50 border rounded-2xl text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all",
                                        formData.confirmPassword && !checks.match ? "border-red-300 focus:ring-red-50 focus:border-red-500" : "border-slate-200 focus:ring-blue-50 focus:border-blue-500 focus:bg-white"
                                    )}
                                />
                                <button
                                    type="button"
                                    onClick={() => toggleShow('confirm')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPasswords.confirm ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                            {formData.confirmPassword && !checks.match && (
                                <p className="text-[12px] text-red-600 font-medium pl-1 slide-in-from-top-1 animate-in">Mật khẩu xác nhận không khớp</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            isLoading={isLoading}
                            disabled={!isValid || isLoading}
                            className={cn(
                                "w-full h-14 rounded-2xl text-[16px] font-bold shadow-lg transition-all active:scale-[0.98] mt-4",
                                isValid
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-200"
                                    : "bg-slate-100 text-slate-400 shadow-none hover:bg-slate-100"
                            )}
                        >
                            Cập nhật mật khẩu mới
                        </Button>
                    </form>
                </div>

                {/* Secure Badge */}
                <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <span>Mã hóa bảo mật 256-bit AES</span>
                </div>
            </div>
        </div>
    );
}
