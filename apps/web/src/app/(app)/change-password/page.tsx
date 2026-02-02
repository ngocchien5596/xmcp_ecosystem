'use client';

import React, { useState } from 'react';

// --- Inline Icons ---

const EyeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

// --- Component ---

export default function ChangePasswordContent() {
    // States: 'idle' (default), 'error' (validation failed), 'success' (completed)
    const [demoState, setDemoState] = useState<'idle' | 'success' | 'error'>('idle');

    // Cycle through states for demo: Idle -> Error -> Success -> Idle
    const toggleDemoState = () => {
        setDemoState(prev => {
            if (prev === 'idle') return 'error';
            if (prev === 'error') return 'success';
            return 'idle';
        });
    };

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] flex justify-center pt-[100px] px-4">
            <div className="w-full max-w-[540px]">

                {/* Form Fields */}
                <div className="space-y-6">

                    {/* Field 1: Old Password */}
                    <div>
                        <label className="block text-[15px] font-bold text-gray-900 mb-2">
                            Mật khẩu cũ <span className="text-red-500">(*)</span>
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                className="w-full h-10 px-3 pr-10 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                            <button className="absolute inset-y-0 right-0 px-3 flex items-center justify-center hover:bg-gray-50 rounded-r-md transition-colors" tabIndex={-1}>
                                <EyeIcon />
                            </button>
                        </div>
                        {demoState === 'error' && (
                            <p className="mt-1.5 text-[13px] text-red-600 font-medium">Mật khẩu cũ không đúng</p>
                        )}
                    </div>

                    {/* Field 2: New Password */}
                    <div>
                        <label className="block text-[15px] font-bold text-gray-900 mb-2">
                            Mật khẩu mới <span className="text-red-500">(*)</span>
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                className="w-full h-10 px-3 pr-10 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                            <button className="absolute inset-y-0 right-0 px-3 flex items-center justify-center hover:bg-gray-50 rounded-r-md transition-colors" tabIndex={-1}>
                                <EyeIcon />
                            </button>
                        </div>
                        {demoState === 'error' && (
                            <p className="mt-1.5 text-[13px] text-red-600 font-medium">Mật khẩu phải từ 6-12 ký tự, bao gồm cả chữ, số và ký tự đặc biệt</p>
                        )}
                    </div>

                    {/* Field 3: Confirm Password */}
                    <div>
                        <label className="block text-[15px] font-bold text-gray-900 mb-2">
                            Nhập lại mật khẩu <span className="text-red-500">(*)</span>
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                className="w-full h-10 px-3 pr-10 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                            <button className="absolute inset-y-0 right-0 px-3 flex items-center justify-center hover:bg-gray-50 rounded-r-md transition-colors" tabIndex={-1}>
                                <EyeIcon />
                            </button>
                        </div>
                        {demoState === 'error' && (
                            <p className="mt-1.5 text-[13px] text-red-600 font-medium">Mật khẩu nhập lại phải trùng với mật khẩu mới</p>
                        )}
                    </div>

                </div>

                {/* Action Button */}
                <div className="mt-8 flex flex-col items-center">
                    <button
                        onClick={toggleDemoState}
                        className="w-[300px] h-10 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded text-[15px] transition-colors shadow-sm"
                    >
                        Đổi mật khẩu
                    </button>

                    {/* Success Message */}
                    {demoState === 'success' && (
                        <p className="mt-4 text-[#16a34a] font-bold text-[15px]">
                            Bạn đã đổi mật khẩu thành công
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}
