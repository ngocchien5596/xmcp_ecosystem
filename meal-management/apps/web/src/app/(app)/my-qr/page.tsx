'use client';

import React from 'react';

// --- Inline SVGs ---

const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const RefreshIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 4v6h-6" />
        <path d="M1 20v-6h6" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
);

const EyeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const SaveIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1e73d8]">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
    </svg>
);

// Mock QR Image
const qrImgUrl = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=480190";

// --- Component ---

export default function MyQrContent() {
    return (
        <div className="w-full min-h-screen bg-[#f8fafc] flex justify-center py-10 px-4">

            {/* QR Card */}
            <div className="relative w-full max-w-[400px] bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col items-center overflow-hidden pt-6 pb-2">
                {/* Thin blue top border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#1e73d8]"></div>

                {/* QR Preview Area */}
                <div className="mt-6 mb-4 relative">
                    {/* Frame */}
                    <div className="w-[240px] h-[240px] bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center shadow-inner relative">

                        {/* Paper Mock */}
                        <div className="w-[200px] h-[200px] bg-white shadow-md rounded-sm flex items-center justify-center p-2">
                            <img src={qrImgUrl} alt="QR Code" className="w-[180px] h-[180px] object-contain" />
                        </div>

                    </div>

                    {/* Right-side mini buttons */}
                    <div className="absolute top-0 -right-14 flex flex-col gap-3">
                        <button className="w-9 h-9 bg-white border border-gray-200 rounded-md flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all">
                            <DownloadIcon />
                        </button>
                        <button className="w-9 h-9 bg-white border border-gray-200 rounded-md flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all">
                            <RefreshIcon />
                        </button>
                    </div>
                </div>

                {/* Info Section */}
                <div className="flex flex-col items-center w-full px-6 space-y-5">

                    {/* Employee ID */}
                    <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">MÃ NHÂN VIÊN</p>
                        <p className="text-2xl font-bold text-gray-900">480190</p>
                    </div>

                    {/* Name */}
                    <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">HỌ VÀ TÊN</p>
                        <p className="text-xl font-bold text-gray-800">Bùi Ngọc Chiến</p>
                    </div>

                    {/* Secret Code */}
                    <div className="text-center w-full">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-2">MÃ BÍ MẬT</p>

                        <div className="flex items-center justify-between w-[200px] h-10 mx-auto bg-gray-50 border border-gray-200 rounded-lg px-4">
                            <div className="flex gap-1">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                                ))}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                <EyeIcon />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Button */}
                <div className="mt-4">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#1e73d8] rounded-lg text-[#1e73d8] font-bold text-sm hover:bg-blue-50 transition-colors shadow-sm">
                        <SaveIcon />
                        Lưu mã
                    </button>
                </div>

            </div>
        </div>
    );
}
