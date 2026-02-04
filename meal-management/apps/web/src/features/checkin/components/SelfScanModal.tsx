'use client';

import React, { useEffect, useState } from 'react';
import { Modal } from '@/components/ui';
import { Html5Qrcode } from 'html5-qrcode';
import { useSelfScan } from '../hooks';
import { CheckinLog } from '../api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils/cn';

interface SelfScanModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SelfScanModal({ isOpen, onClose }: SelfScanModalProps) {
    const [scanner, setScanner] = useState<Html5Qrcode | null>(null);
    const selfScanMutation = useSelfScan();

    // Result State
    const [successData, setSuccessData] = useState<CheckinLog | null>(null);
    const [errorData, setErrorData] = useState<string | null>(null);
    const [mealInfo, setMealInfo] = useState<{ mealType: string; mealDate: string } | null>(null);

    useEffect(() => {
        // Only start scanner if modal is open and we DON'T have success or error data yet
        if (isOpen && !successData && !errorData) {
            const html5QrCode = new Html5Qrcode('self-scan-reader');
            setScanner(html5QrCode);

            html5QrCode.start(
                { facingMode: 'environment' },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                async (decodedText) => {
                    if (selfScanMutation.isPending) return;

                    try {
                        // Stop scanner first to avoid redundant scans
                        await html5QrCode.stop().catch(() => { });

                        const response = await selfScanMutation.mutateAsync({ qrToken: decodedText }) as any;

                        if (response && response.success && response.data) {
                            setSuccessData(response.data);
                            setMealInfo(response.meal || null);
                        } else {
                            setErrorData(response.error || 'Dữ liệu phản hồi không hợp lệ');
                        }
                    } catch (err: any) {
                        console.error('Scan handling error:', err);
                        // Extract error message from API response
                        const errMsg = err?.error || err?.message || 'Có lỗi xảy ra khi quét mã';
                        setErrorData(errMsg);
                    }
                },
                () => { }
            ).catch(err => {
                console.error('Failed to start scanner:', err);
            });
        } else {
            // Cleanup scanner when closing or when result is shown
            if (scanner) {
                scanner.stop().then(() => scanner.clear()).catch(() => { });
                setScanner(null);
            }
        }

        return () => {
            if (scanner) {
                scanner.stop().then(() => scanner.clear()).catch(() => { });
            }
        };
    }, [isOpen, !!successData, !!errorData]);

    const handleReset = () => {
        setSuccessData(null);
        setErrorData(null);
        setMealInfo(null);
    };

    const handleClose = () => {
        handleReset();
        onClose();
    };

    const renderHeaderStatus = (type: 'success' | 'error') => {
        const isSuccess = type === 'success';
        return (
            <div className="flex flex-col items-center mb-6">
                <div className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center mb-4 relative",
                    isSuccess ? "bg-emerald-100" : "bg-rose-100"
                )}>
                    <div className={cn(
                        "absolute inset-0 rounded-full animate-ping opacity-20",
                        isSuccess ? "bg-emerald-500" : "bg-rose-500"
                    )} />
                    {isSuccess ? (
                        <svg className="w-10 h-10 text-emerald-600 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    ) : (
                        <svg className="w-10 h-10 text-rose-600 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                            <circle cx="12" cy="12" r="10" strokeWidth="2" className="opacity-20" />
                            <path d="M12 8v4" />
                            <path d="M12 16h.01" />
                        </svg>
                    )}
                </div>
                <h3 className={cn(
                    "text-xl font-black mb-1 tracking-tight uppercase",
                    isSuccess ? "text-emerald-700" : "text-rose-700"
                )}>
                    {isSuccess ? "ĐIỂM DANH THÀNH CÔNG" : "ĐIỂM DANH THẤT BẠI"}
                </h3>
            </div>
        );
    };

    const formatDateSafe = (dateStr: string | undefined, pattern: string) => {
        if (!dateStr) return '--:--';
        try {
            return format(new Date(dateStr), pattern);
        } catch (e) {
            return '--:--';
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={(successData || errorData) ? "" : "Quét mã nhận cơm"}
        >
            {/* 
                CRITICAL FIX: Keep the scanner container ALWAYS in DOM while result is shown 
                to avoid "Application error" crash when html5-qrcode tries to clean up 
                a removed element.
            */}
            <div className={cn(
                "flex flex-col items-center py-4",
                (successData || errorData) ? "hidden h-0 overflow-hidden" : "block"
            )}>
                <div
                    id="self-scan-reader"
                    className="w-full aspect-square max-w-[300px] overflow-hidden rounded-2xl border-4 border-brand bg-slate-900 shadow-2xl"
                >
                    <div id="self-reader" className="w-full h-full" />
                </div>
                <div className="mt-8 text-center space-y-2">
                    <p className="text-sm font-bold text-slate-700">Vui lòng quét mã QR tại nhà ăn</p>
                    <p className="text-xs text-slate-400">Giữ camera ổn định trước mã QR để điểm danh</p>
                </div>

                {selfScanMutation.isPending && (
                    <div className="mt-6 flex items-center gap-2 px-4 py-2 bg-brand-soft text-brand rounded-full animate-pulse border border-brand-soft2">
                        <div className="w-2 h-2 bg-brand rounded-full animate-bounce" />
                        <span className="text-[11px] font-black uppercase tracking-widest">Đang chờ quét...</span>
                    </div>
                )}
            </div>

            {successData && (
                <div className="flex flex-col items-center py-2 animate-in fade-in zoom-in duration-500">
                    {renderHeaderStatus('success')}

                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-6 px-4 py-1 bg-emerald-50 rounded-full">
                        Ghi nhận lúc: {formatDateSafe(successData.checkinTime, 'HH:mm:ss')}
                    </p>

                    {/* Compact Ticket */}
                    <div className="w-full bg-slate-50 rounded-2xl p-5 border-2 border-dashed border-slate-200 relative overflow-hidden">
                        <div className="space-y-4">
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Nhân viên</p>
                                <h4 className="text-sm font-black text-vttext-primary line-clamp-1">{successData.employee?.fullName || 'Nhân viên'}</h4>
                                <p className="text-xs font-bold text-brand mt-0.5">MSNV: {successData.employee?.employeeCode || '---'}</p>
                            </div>

                            <div className="w-full h-px bg-slate-200" />

                            <div className="flex justify-between items-center text-center px-2">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Bữa ăn</p>
                                    <span className={cn(
                                        "px-2 py-0.5 rounded text-[10px] font-black uppercase",
                                        mealInfo?.mealType === 'LUNCH' ? "bg-orange-100 text-orange-700" : "bg-indigo-100 text-indigo-700"
                                    )}>
                                        {mealInfo?.mealType === 'LUNCH' ? 'Bữa Trưa' : 'Bữa Tối'}
                                    </span>
                                </div>
                                <div className="w-px h-8 bg-slate-200" />
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Ngày ăn</p>
                                    <p className="text-xs font-bold text-slate-700">
                                        {formatDateSafe(successData.checkinTime, 'dd/MM/yyyy')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="mt-6 text-[11px] font-bold text-slate-400 italic text-center px-4 leading-relaxed">
                        Vui lòng đưa màn hình này cho nhân viên nhà ăn<br />để nhận suất ăn của bạn.
                    </p>

                    <button
                        onClick={handleClose}
                        className="mt-8 w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all active:scale-[0.98] shadow-lg shadow-slate-200"
                    >
                        ĐÓNG
                    </button>
                </div>
            )}

            {errorData && (
                <div className="flex flex-col items-center py-6 animate-in fade-in zoom-in duration-500">
                    {renderHeaderStatus('error')}

                    <div className="w-full bg-rose-50 rounded-2xl p-6 border-2 border-dashed border-rose-200 text-center mb-6">
                        <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-2">Lý do thất bại</p>
                        <p className="text-base font-bold text-rose-900 leading-tight">
                            {errorData}
                        </p>
                    </div>

                    <p className="text-[11px] font-bold text-slate-400 italic text-center px-4 leading-relaxed mb-8">
                        Vui lòng kiểm tra lại mã QR hoặc<br />liên hệ bộ phận nhân sự để được hỗ trợ.
                    </p>

                    <div className="flex gap-3 w-full">
                        <button
                            onClick={handleReset}
                            className="flex-1 h-12 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition-all active:scale-[0.98] shadow-lg shadow-rose-200"
                        >
                            THỬ LẠI
                        </button>
                        <button
                            onClick={handleClose}
                            className="flex-1 h-12 bg-white border-2 border-slate-200 text-slate-600 rounded-xl font-bold transition-all hover:bg-slate-50"
                        >
                            ĐÓNG
                        </button>
                    </div>
                </div>
            )}
        </Modal>
    );
}
