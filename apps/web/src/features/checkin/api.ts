import { apiClient } from '@/lib/api';
import type { CheckInRequest, CheckInResponse, CheckInRecord } from './types';

export const checkinApi = {
    checkin: (data: CheckInRequest) =>
        apiClient.post<CheckInResponse>('/checkin', data),

    getRecords: (date: string) =>
        apiClient.get<CheckInRecord[]>(`/checkin/records?date=${date}`),

    getTodayStats: () =>
        apiClient.get<{ lunch: number; dinner: number }>('/checkin/today-stats'),
};
