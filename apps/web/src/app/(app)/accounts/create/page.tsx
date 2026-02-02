'use client';

import React from 'react';

// --- Inline SVGs ---

const ImportDocIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="12" />
        <polyline points="9 15 12 12 15 15" />
    </svg>
);

const CloudUploadIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" />
        <path d="m16 16-4-4-4 4" />
    </svg>
);

const UploadArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const UserPlusIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="20" y1="8" x2="20" y2="14" />
        <line x1="23" y1="11" x2="17" y2="11" />
    </svg>
);

const IdCardIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M7 15h.01" />
        <path d="M11 15h2" />
    </svg>
);

const UserIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const BuildingIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01" />
        <path d="M16 6h.01" />
        <path d="M8 10h.01" />
        <path d="M16 10h.01" />
        <path d="M8 14h.01" />
        <path d="M16 14h.01" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

// --- Component ---

export default function AccountCreateContent() {
    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-4 py-6 flex justify-center items-start">
            <div className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* LEFT CARD: Import from Excel */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                            <ImportDocIcon />
                        </div>
                        <h2 className="text-base font-bold text-gray-800">Import từ Excel</h2>
                    </div>

                    {/* Dropzone */}
                    <div className="flex-1 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 flex flex-col items-center justify-center gap-2 min-h-[180px] cursor-pointer hover:bg-blue-50/30 transition-colors">
                        <CloudUploadIcon />
                        <div className="text-center">
                            <span className="text-blue-600 font-semibold text-sm">Nhấn để tải lên</span>
                            <span className="text-gray-500 text-sm"> hoặc kéo thả file</span>
                        </div>
                        <p className="text-[11px] text-gray-400">XLSX, XLS (Tối đa 10MB)</p>
                    </div>

                    {/* Template Link */}
                    <div className="mt-3 mb-4">
                        <a href="#" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 hover:underline text-sm font-medium">
                            <DownloadIcon />
                            Tải file mẫu (.xlsx)
                        </a>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-100 mb-4"></div>

                    {/* Action Button */}
                    <button className="w-full h-10 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors text-sm">
                        <UploadArrowIcon />
                        Import dữ liệu
                    </button>
                </div>

                {/* RIGHT CARD: Manual Create */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center">
                            <UserPlusIcon />
                        </div>
                        <h2 className="text-base font-bold text-gray-800">Tạo thủ công</h2>
                    </div>

                    {/* Form Fields */}
                    <div className="flex-1 space-y-3">
                        {/* Employee Code */}
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Mã nhân viên</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <IdCardIcon />
                                </div>
                                <input
                                    type="text"
                                    placeholder="VD: NV001"
                                    className="w-full h-10 pl-9 pr-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* Full Name */}
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Họ và tên</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <UserIcon />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Nguyễn Văn A"
                                    className="w-full h-10 pl-9 pr-3 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Phòng ban</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <BuildingIcon />
                                </div>
                                <select
                                    className="w-full h-10 pl-9 pr-9 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 appearance-none cursor-pointer transition-all"
                                    defaultValue=""
                                >
                                    <option value="" disabled>Chọn phòng ban</option>
                                    <option value="cntt">Phòng CNTT</option>
                                    <option value="hcns">Phòng HCNS</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                                    <ChevronDownIcon />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-100 my-4"></div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                        <button className="w-full h-9 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors text-sm">
                            Lưu nháp
                        </button>
                        <button className="w-full h-10 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors text-sm">
                            <CheckIcon />
                            Thêm tài khoản
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
