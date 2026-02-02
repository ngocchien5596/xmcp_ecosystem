'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { reportsApi } from './api';
import type { ReportFilter } from './types';

export function useMonthlyReport(year: number, month: number) {
    return useQuery({
        queryKey: ['monthly-report', year, month],
        queryFn: () => reportsApi.getMonthlyReport(year, month),
    });
}

export function useDailyReport(date: string) {
    return useQuery({
        queryKey: ['daily-report', date],
        queryFn: () => reportsApi.getDailyReport(date),
        enabled: !!date,
    });
}

export function useDepartmentReport(filter: ReportFilter) {
    return useQuery({
        queryKey: ['department-report', filter],
        queryFn: () => reportsApi.getDepartmentReport(filter),
        enabled: !!filter.startDate && !!filter.endDate,
    });
}

export function useExportReport() {
    return useMutation({
        mutationFn: (filter: ReportFilter) => reportsApi.exportExcel(filter),
        onSuccess: (data) => {
            // Open download link
            if (data.downloadUrl) {
                window.open(data.downloadUrl, '_blank');
            }
        },
    });
}
