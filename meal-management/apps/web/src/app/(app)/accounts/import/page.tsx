'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { accountApi } from '@/features/accounts/api';

// Inline Icons
const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
    </svg>
);

const FileIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="12" />
        <line x1="9" y1="15" x2="15" y2="15" />
    </svg>
);

const UploadCloudIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 mb-2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const UploadIconSmall = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

const AlertCircleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

export default function ImportAccountContent() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [importResult, setImportResult] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFiles = Array.from(e.dataTransfer.files);
        if (droppedFiles.length > 0) {
            handleFileSelection(droppedFiles[0]);
        }
    };

    const handleFileSelection = (selectedFile: File) => {
        if (!selectedFile.name.match(/\.(xlsx|xls)$/)) {
            toast.error('Vui lòng chọn file Excel (.xlsx, .xls)');
            return;
        }
        setFile(selectedFile);
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFileSelection(e.target.files[0]);
        }
    };

    const handleClickUpload = () => {
        fileInputRef.current?.click();
    };

    const handleImport = async () => {
        if (!file) return;

        setIsImporting(true);
        try {
            const res = await accountApi.importAccounts(file);
            console.log('Import res:', res);

            if (res.success) {
                setImportResult(res.data);
                toast.success(res.message || 'Nhập dữ liệu hoàn tất!');
            } else {
                toast.error(res.message || 'Import thất bại');
            }
        } catch (error: any) {
            console.error(error);
            toast.error(error.message || 'Lỗi khi nhập file');
        } finally {
            setIsImporting(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setImportResult(null);
    };

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-7 py-6">

            {/* HEADER */}
            <div className="flex items-center gap-4 mb-8">
                <Link href="/accounts" className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                    <ArrowLeftIcon />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Import tài khoản</h1>
                    <p className="text-[15px] text-gray-500">Thêm nhiều nhân viên cùng lúc từ file Excel</p>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="max-w-4xl mx-auto">
                {!importResult ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden p-8">

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-full">
                                <FileIcon />
                            </div>
                            <h2 className="text-lg font-bold text-gray-900">Import từ Excel</h2>
                        </div>

                        {/* DRAG & DROP ZONE */}
                        <div
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                            onDrop={onDrop}
                            onClick={handleClickUpload}
                            className={`
                            border-2 border-dashed rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all duration-200
                            ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}
                        `}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept=".xlsx, .xls"
                                className="hidden"
                                onChange={handleFileInputChange}
                            />

                            {file ? (
                                <div className="text-center p-4">
                                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <FileIcon />
                                    </div>
                                    <p className="text-lg font-medium text-gray-900 truncate max-w-xs">{file.name}</p>
                                    <p className="text-sm text-gray-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                                    <p className="text-sm text-blue-600 font-medium mt-4 hover:underline">Chọn file khác</p>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <div className="flex justify-center">
                                        <UploadCloudIcon />
                                    </div>
                                    <p className="text-[15px] text-gray-600">
                                        <span className="text-blue-600 font-semibold hover:underline">Nhấn để tải lên</span> hoặc kéo thả file
                                    </p>
                                    <p className="text-xs text-gray-400 mt-2 uppercase">XLSX, XLS (Tối đa 10MB)</p>
                                </div>
                            )}
                        </div>

                        {/* ACTIONS */}
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <button
                                onClick={async () => {
                                    try {
                                        toast.loading('Đang tạo file mẫu...', { id: 'dl-template' });
                                        await accountApi.downloadTemplate();
                                        toast.success('Đã tải xuống file mẫu!', { id: 'dl-template' });
                                    } catch (e) {
                                        toast.error('Lỗi tải file mẫu', { id: 'dl-template' });
                                    }
                                }}
                                className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                            >
                                <DownloadIcon />
                                Tải file mẫu (.xlsx)
                            </button>

                            <button
                                onClick={handleImport}
                                disabled={!file || isImporting}
                                className="w-full sm:w-auto h-11 px-6 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isImporting ? (
                                    <span>Đang xử lý...</span>
                                ) : (
                                    <>
                                        <UploadIconSmall />
                                        Import dữ liệu
                                    </>
                                )}
                            </button>
                        </div>

                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* RESULT SUMMARY CARDS */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                                <p className="text-sm text-gray-500 font-medium">Tổng số dòng</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{importResult?.total || 0}</p>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-green-500">
                                <p className="text-sm text-green-600 font-medium">Tạo mới</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{importResult?.created || 0}</p>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
                                <p className="text-sm text-blue-600 font-medium">Cập nhật</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{importResult?.updated || 0}</p>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-red-500">
                                <p className="text-sm text-red-600 font-medium">Thất bại</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{importResult?.failed || 0}</p>
                            </div>
                        </div>

                        {/* IMPORTED ITEMS TABLE */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                                <h3 className="font-bold text-gray-900">Danh sách nhập thành công</h3>
                                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-medium">
                                    {(importResult?.importedItems || []).length} nhân viên
                                </span>
                            </div>
                            <div className="max-h-[400px] overflow-y-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase sticky top-0">
                                        <tr>
                                            <th className="px-6 py-3">Mã NV</th>
                                            <th className="px-6 py-3">Họ tên</th>
                                            <th className="px-6 py-3">Trạng thái</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {(importResult?.importedItems || []).map((item: any, idx: number) => (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.code}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{item.name}</td>
                                                <td className="px-6 py-4">
                                                    {item.status === 'CREATED' ? (
                                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                                            <CheckCircleIcon /> Tạo mới
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                                            Cập nhật
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                        {(importResult?.importedItems || []).length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="px-6 py-10 text-center text-gray-400 italic">
                                                    Không có dữ liệu thành công
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* ERRORS LIST */}
                        {(importResult?.errors || []).length > 0 && (
                            <div className="bg-red-50 rounded-xl border border-red-100 p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <AlertCircleIcon />
                                    <h3 className="font-bold text-red-800">Chi tiết lỗi</h3>
                                </div>
                                <ul className="space-y-3">
                                    {(importResult?.errors || []).map((err: any, idx: number) => (
                                        <li key={idx} className="text-sm border-b border-red-100 pb-2 last:border-0 last:pb-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-bold text-red-800">Dòng {err.row}</span>
                                                {err.code && <span className="text-xs bg-red-100 px-1.5 py-0.5 rounded font-mono font-bold text-red-700">{err.code}</span>}
                                                {err.name && <span className="text-xs font-bold text-gray-700">- {err.name}</span>}
                                            </div>
                                            <p className="text-red-600 pl-4">{err.message}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* FOOTER ACTIONS */}
                        <div className="flex items-center justify-end gap-3 pt-4">
                            <button
                                onClick={handleReset}
                                className="px-6 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold rounded-lg transition-colors shadow-sm text-sm"
                            >
                                Tiếp tục Import
                            </button>
                            <Link
                                href="/accounts"
                                className="px-6 py-2.5 bg-[#1e73d8] hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-sm text-sm"
                            >
                                Quay lại danh sách
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

