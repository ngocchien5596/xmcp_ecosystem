'use client';

import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
    useSystemConfig,
    useUpdateSystemConfig,
    useDepartments,
    usePositions,
    useCreateDepartment,
    useCreatePosition,
    useUpdateDepartment,
    useUpdatePosition,
    useDeleteDepartment,
    useDeletePosition
} from '@/features/system';
import { ConfirmDialog } from '@/components/ui';
// --- Inline SVGs ---

const DollarIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
);

const ClockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const SmallClockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const BuildingListIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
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

const BriefcaseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

const PlusCircleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const EditIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);

const SaveIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
        <polyline points="17 21 17 13 7 13 7 21" />
        <polyline points="7 3 7 8 15 8" />
    </svg>
);

// --- Component ---

export default function SystemConfigContent() {
    const { data: config, isLoading } = useSystemConfig();
    const updateConfig = useUpdateSystemConfig();

    const { data: departments } = useDepartments();
    const { data: positions } = usePositions();

    const createDept = useCreateDepartment();
    const deleteDept = useDeleteDepartment();

    const createPos = useCreatePosition();
    const deletePos = useDeletePosition();
    const updateDept = useUpdateDepartment();
    const updatePos = useUpdatePosition();

    // Local state for inputs
    const [price, setPrice] = useState<string>('');
    const [cutOffHour, setCutOffHour] = useState<string>('');
    const [isSaving, setIsSaving] = useState(false);

    // Modal State
    const [activeModal, setActiveModal] = useState<'dept' | 'pos' | null>(null);
    const [newItemName, setNewItemName] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);

    // Confirm Dialog State
    const [confirmDelete, setConfirmDelete] = useState<{ type: 'dept' | 'pos', id: string } | null>(null);

    // Sync local state when data loads
    useEffect(() => {
        if (config) {
            setPrice(config['MEAL_PRICE'] || '0');
            setCutOffHour(config['CUT_OFF_HOUR'] || '16');
        }
    }, [config]);

    const handleSaveConfig = async (key: string, value: string) => {
        if (!key) return;
        setIsSaving(true);
        try {
            await updateConfig.mutateAsync({ key, value });
            toast.success('Lưu cấu hình thành công!');
        } catch (error: any) {
            console.error('Failed to save config:', error);
            const msg = error?.response?.data?.error?.message || error?.message || 'Lỗi không xác định';
            toast.error(`Không thể lưu cấu hình: ${msg}`);
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveItem = async () => {
        if (!newItemName.trim()) return;
        try {
            if (activeModal === 'dept') {
                if (editingId) {
                    await updateDept.mutateAsync({ id: editingId, name: newItemName });
                } else {
                    await createDept.mutateAsync(newItemName);
                }
            } else if (activeModal === 'pos') {
                if (editingId) {
                    await updatePos.mutateAsync({ id: editingId, name: newItemName });
                } else {
                    await createPos.mutateAsync(newItemName);
                }
            }
            setNewItemName('');
            setEditingId(null);
            setActiveModal(null);
            toast.success(editingId ? 'Cập nhật thành công!' : 'Thêm mới thành công!');
        } catch (error: any) {
            const msg = error?.response?.data?.error?.message || error?.message || 'Vui lòng thử lại sau';
            toast.error(`Thao tác thất bại: ${msg}`);
        }
    };

    const openCreateModal = (type: 'dept' | 'pos') => {
        setActiveModal(type);
        setEditingId(null);
        setNewItemName('');
    };

    const openEditModal = (type: 'dept' | 'pos', item: { id: string, name: string }) => {
        setActiveModal(type);
        setEditingId(item.id);
        setNewItemName(item.name);
    };

    const handleDeleteClick = (type: 'dept' | 'pos', id: string) => {
        setConfirmDelete({ type, id });
    };

    const handleConfirmDelete = async () => {
        if (!confirmDelete) return;
        const { type, id } = confirmDelete;
        try {
            if (type === 'dept') {
                await deleteDept.mutateAsync(id);
            } else {
                await deletePos.mutateAsync(id);
            }
            toast.success('Xóa thành công!');
        } catch (error: any) {
            const msg = error?.response?.data?.error?.message || error?.message || 'Vui lòng thử lại';
            toast.error(`Không thể xóa: ${msg}`);
        } finally {
            setConfirmDelete(null);
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500">Đang tải cấu hình...</div>;
    }

    return (
        <div className="w-full min-h-screen bg-[#f8fafc] px-7 py-6">

            {/* 2) PAGE TITLE BLOCK */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Cấu hình hệ thống</h1>
                <p className="text-[15px] text-gray-500">Quản lý các thiết lập chung cho toàn hệ thống suất ăn</p>
            </div>

            {/* 3) TOP ROW: TWO CONFIG CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-7">

                {/* CARD A: Tiền ăn 1 bữa */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm p-5 relative flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                            <DollarIcon />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Tiền ăn 1 bữa</h2>
                    </div>

                    <p className="text-[15px] text-gray-500 mb-5 leading-relaxed">
                        Thiết lập đơn giá cho mỗi suất ăn. Giá này sẽ được áp dụng cho tất cả các bữa ăn đăng ký mới.
                    </p>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Đơn giá (VND)</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full h-11 pl-4 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all font-medium"
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 text-sm">
                                VND
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto flex justify-end">
                        <button
                            onClick={() => handleSaveConfig('MEAL_PRICE', price)}
                            disabled={isSaving}
                            className="px-4 py-2 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
                        >
                            <SaveIcon />
                            Lưu thay đổi
                        </button>
                    </div>
                </div>

                {/* CARD B: Giờ chốt đăng ký */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm p-5 relative flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                            <ClockIcon />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Giờ chốt đăng ký</h2>
                    </div>

                    <p className="text-[15px] text-gray-500 mb-5 leading-relaxed">
                        Thiết lập thời gian hết hạn đăng ký suất ăn cho ngày hôm sau. Sau giờ này, nhân viên không thể đăng ký hoặc hủy.
                    </p>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Thời gian chốt hằng ngày</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={cutOffHour}
                                onChange={(e) => setCutOffHour(e.target.value)}
                                className="w-full h-11 pl-4 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <SmallClockIcon />
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto flex justify-end">
                        <button
                            onClick={() => handleSaveConfig('CUT_OFF_HOUR', cutOffHour)}
                            disabled={isSaving}
                            className="px-4 py-2 bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
                        >
                            <SaveIcon />
                            Lưu thay đổi
                        </button>
                    </div>
                </div>

            </div>

            {/* 4) BOTTOM ROW: TWO TABLE CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

                {/* TABLE CARD LEFT: Phòng ban */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                                <BuildingListIcon />
                            </div>
                            <h3 className="text-[17px] font-bold text-gray-900">Phòng ban</h3>
                        </div>
                        <button
                            onClick={() => openCreateModal('dept')}
                            className="flex items-center gap-1.5 text-[#2563eb] hover:text-blue-700 transition-colors text-sm font-semibold"
                        >
                            < PlusCircleIcon />
                            Thêm mới
                        </button>
                    </div>

                    <div className="flex-1">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f9fafb] border-b border-gray-100">
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-[60px]">STT</th>
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">TÊN PHÒNG BAN</th>
                                    <th className="py-3 px-5 w-[100px]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {departments?.length === 0 && (
                                    <tr><td colSpan={3} className="py-4 text-center text-gray-500">Chưa có dữ liệu</td></tr>
                                )}
                                {departments?.map((dept, index) => (
                                    <tr key={dept.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 px-5 text-[15px] font-semibold text-gray-500">{index + 1}</td>
                                        <td className="py-4 px-5 text-[15px] text-gray-900 font-medium">{dept.name}</td>
                                        <td className="py-4 px-5 flex justify-end gap-3">
                                            <button
                                                onClick={() => openEditModal('dept', dept)}
                                                className="text-gray-400 hover:text-blue-600 transition-colors"
                                            >
                                                <EditIcon />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick('dept', dept.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/30 flex justify-between items-center text-xs text-gray-500 font-medium">
                            <span>Tổng số: {departments?.length || 0} phòng ban</span>
                        </div>
                    </div>
                </div>

                {/* TABLE CARD RIGHT: Chức vụ */}
                <div className="bg-white rounded-xl border border-[#eef2f7] shadow-sm overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                                <BriefcaseIcon />
                            </div>
                            <h3 className="text-[17px] font-bold text-gray-900">Chức vụ</h3>
                        </div>
                        <button
                            onClick={() => openCreateModal('pos')}
                            className="flex items-center gap-1.5 text-[#2563eb] hover:text-blue-700 transition-colors text-sm font-semibold"
                        >
                            < PlusCircleIcon />
                            Thêm mới
                        </button>
                    </div>

                    <div className="flex-1">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f9fafb] border-b border-gray-100">
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-[60px]">STT</th>
                                    <th className="py-3 px-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">TÊN CHỨC VỤ</th>
                                    <th className="py-3 px-5 w-[100px]"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {positions?.length === 0 && (
                                    <tr><td colSpan={3} className="py-4 text-center text-gray-500">Chưa có dữ liệu</td></tr>
                                )}
                                {positions?.map((pos, index) => (
                                    <tr key={pos.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 px-5 text-[15px] font-semibold text-gray-500">{index + 1}</td>
                                        <td className="py-4 px-5 text-[15px] text-gray-900 font-medium">{pos.name}</td>
                                        <td className="py-4 px-5 flex justify-end gap-3">
                                            <button
                                                onClick={() => openEditModal('pos', pos)}
                                                className="text-gray-400 hover:text-blue-600 transition-colors"
                                            >
                                                <EditIcon />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick('pos', pos.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/30 flex justify-between items-center text-xs text-gray-500 font-medium">
                            <span>Tổng số: {positions?.length || 0} chức vụ</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* MODAL */}
            {activeModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-900">
                                {editingId ? 'Cập nhật' : 'Thêm mới'} {activeModal === 'dept' ? 'phòng ban' : 'chức vụ'}
                            </h3>
                            <button
                                onClick={() => setActiveModal(null)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-5">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tên {activeModal === 'dept' ? 'phòng ban' : 'chức vụ'}
                            </label>
                            <input
                                autoFocus
                                type="text"
                                value={newItemName}
                                onChange={(e) => setNewItemName(e.target.value)}
                                className="w-full h-10 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder={`Nhập tên ${activeModal === 'dept' ? 'phòng ban' : 'chức vụ'}...`}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSaveItem();
                                }}
                            />
                        </div>
                        <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                            <button
                                onClick={() => setActiveModal(null)}
                                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleSaveItem}
                                disabled={!newItemName.trim() || createDept.isPending || createPos.isPending || updateDept.isPending || updatePos.isPending}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                            >
                                {createDept.isPending || createPos.isPending || updateDept.isPending || updatePos.isPending ? 'Đang lưu...' : (editingId ? 'Cập nhật' : 'Thêm mới')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <ConfirmDialog
                isOpen={!!confirmDelete}
                onClose={() => setConfirmDelete(null)}
                onConfirm={handleConfirmDelete}
                isLoading={deleteDept.isPending || deletePos.isPending}
                title={`Xác nhận xóa ${confirmDelete?.type === 'dept' ? 'phòng ban' : 'chức vụ'}`}
                description="Hành động này không thể hoàn tác. Các dữ liệu liên quan có thể bị ảnh hưởng."
                confirmText="Đồng ý xóa"
                cancelText="Hủy"
                type="danger"
            />
        </div>
    );
}
