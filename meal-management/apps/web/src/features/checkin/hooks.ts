import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkinApi } from './api';
import toast from 'react-hot-toast';

export const useManualCheckin = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: checkinApi.manualCheckin,
        onSuccess: (response, variables) => {
            if (response.success) {
                toast.success('Check-in thành công!');
                queryClient.invalidateQueries({ queryKey: ['meal', variables.mealEventId] });
            } else {
                toast.error(response.error || 'Check-in thất bại');
            }
        },
        onError: (err: any) => {
            const message = err.response?.data?.error || 'Có lỗi xảy ra khi check-in';
            toast.error(message);
        }
    });
};

export const useScanEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: checkinApi.scanEmployee,
        onSuccess: (response, variables) => {
            if (response.success) {
                toast.success('Quét mã thành công!');
                queryClient.invalidateQueries({ queryKey: ['meal', variables.mealEventId] });
            } else {
                toast.error(response.error || 'Quét mã thất bại');
            }
        },
        onError: (err: any) => {
            const message = err.response?.data?.error || 'Có lỗi xảy ra khi quét mã';
            toast.error(message);
        }
    });
};
