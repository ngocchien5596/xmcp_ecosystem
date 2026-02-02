'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { checkinApi } from './api';
import type { CheckInRequest } from './types';

export function useCheckin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CheckInRequest) => checkinApi.checkin(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['checkin-records'] });
            queryClient.invalidateQueries({ queryKey: ['today-stats'] });
        },
    });
}

export function useCheckinRecords(date: string) {
    return useQuery({
        queryKey: ['checkin-records', date],
        queryFn: () => checkinApi.getRecords(date),
    });
}

export function useTodayStats() {
    return useQuery({
        queryKey: ['today-stats'],
        queryFn: () => checkinApi.getTodayStats(),
        refetchInterval: 30000, // Refetch every 30 seconds
    });
}
