'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useAuthStore } from '@/features/auth/store';
import { authApi } from '@/features/auth/api';
import QRCode from 'qrcode';
import toast from 'react-hot-toast';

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

// --- Component ---

export default function MyQrContent() {
    const { user, checkAuth } = useAuthStore();
    const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
    const [secretCode, setSecretCode] = useState<string>('');
    const [showSecret, setShowSecret] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Initialize secret code from user
    useEffect(() => {
        if (user?.secretCode) {
            setSecretCode(user.secretCode);
        }
    }, [user]);

    const [qrTimestamp, setQrTimestamp] = useState<number>(Date.now());

    // Generate QR whenever user or timestamp changes
    useEffect(() => {
        const generateQR = async () => {
            if (!user?.employeeCode) return;
            setIsGenerating(true);
            try {
                // QR content: JSON string with basic info + timestamp to make it dynamic
                const qrData = JSON.stringify({
                    id: user.id,
                    code: user.employeeCode,
                    name: user.fullName,
                    type: 'EMPLOYEE',
                    ts: qrTimestamp
                });

                const url = await QRCode.toDataURL(qrData, {
                    width: 300,
                    margin: 2,
                    color: {
                        dark: '#000000',
                        light: '#ffffff'
                    }
                });
                setQrCodeUrl(url);
            } catch (err) {
                console.error('QR Generation failed', err);
                toast.error('Không thể tạo mã QR');
            } finally {
                setIsGenerating(false);
            }
        };

        generateQR();
    }, [user, qrTimestamp]);

    const handleDownload = () => {
        if (!qrCodeUrl) {
            toast.error('Chưa có mã QR để tải');
            return;
        }

        try {
            const link = document.createElement('a');
            link.href = qrCodeUrl;
            link.download = `QR-${user?.employeeCode || 'code'}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success('Tải mã QR thành công!');
        } catch (error) {
            toast.error('Lỗi khi tải mã QR');
        }
    };

    const handleRegenerate = () => {
        // Just update timestamp to change QR image
        setQrTimestamp(Date.now());
        toast.success('Đã làm mới mã QR');
    };

    const handleSaveManual = async () => {
        if (!secretCode) return;
        setIsSaving(true);
        try {
            await authApi.updateSecretCode(secretCode);
            toast.success('Đã lưu mã bí mật!');
            await checkAuth();
        } catch (error) {
            console.error(error);
            toast.error('Lỗi khi lưu mã');
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) return <div className="p-8 text-center text-gray-500">Đang tải thông tin...</div>;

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

                        {/* Paper Mock or Canvas */}
                        <div className="w-[200px] h-[200px] bg-white shadow-md rounded-sm flex items-center justify-center p-2">
                            {qrCodeUrl ? (
                                <img src={qrCodeUrl} alt="QR Code" className="w-[180px] h-[180px] object-contain" />
                            ) : (
                                <div className="text-xs text-gray-400">Đang tạo mã...</div>
                            )}
                        </div>

                    </div>

                    {/* Right-side mini buttons */}
                    <div className="absolute top-0 -right-14 flex flex-col gap-3">
                        <button
                            onClick={handleDownload}
                            className="w-9 h-9 bg-white border border-gray-200 rounded-md flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all"
                            title="Tải mã QR"
                        >
                            <DownloadIcon />
                        </button>
                        <button
                            onClick={handleRegenerate}
                            className="w-9 h-9 bg-white border border-gray-200 rounded-md flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all"
                            title="Làm mới & Lưu ngay"
                        >
                            <RefreshIcon />
                        </button>
                    </div>
                </div>

                {/* Info Section */}
                <div className="flex flex-col items-center w-full px-6 space-y-5">

                    {/* Employee ID */}
                    <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">MÃ NHÂN VIÊN</p>
                        <p className="text-2xl font-bold text-gray-900">{user.employeeCode || '---'}</p>
                    </div>

                    {/* Name */}
                    <div className="text-center">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">HỌ VÀ TÊN</p>
                        <p className="text-xl font-bold text-gray-800">{user.fullName || '---'}</p>
                    </div>

                    {/* Secret Code (Editable) */}
                    <div className="text-center w-full">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-2">MÃ BÍ MẬT</p>
                        <div className="flex items-center justify-between w-[240px] h-10 mx-auto bg-gray-50 border border-gray-200 rounded-lg px-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all">
                            <input
                                type={showSecret ? "text" : "password"}
                                value={secretCode}
                                onChange={(e) => setSecretCode(e.target.value)}
                                className="bg-transparent border-none outline-none w-full text-sm font-bold text-gray-800 tracking-widest px-2"
                                placeholder="Nhập mã bí mật..."
                            />
                            <button
                                onClick={() => setShowSecret(!showSecret)}
                                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <EyeIcon />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Button: Save Manual Secret Code */}
                <div className="mt-8 mb-4">
                    <button
                        onClick={handleSaveManual}
                        disabled={isSaving || !secretCode}
                        className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#1e73d8] rounded-lg text-[#1e73d8] font-bold text-sm hover:bg-blue-50 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <SaveIcon />
                        {isSaving ? 'Đang lưu...' : 'Lưu mã bí mật'}
                    </button>
                </div>

            </div>

            <div className="fixed bottom-4 flex flex-col items-center gap-2">
                <div className="text-xs text-gray-400">
                    Mã QR này được dùng để điểm danh nhận suất ăn
                </div>
            </div>
        </div>
    );
}
