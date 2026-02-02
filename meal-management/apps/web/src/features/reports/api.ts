import { apiClient } from '@/lib/api';
import type { ReportFilter, MonthlyReport, DailyReport, DepartmentSummary } from './types';

export const reportsApi = {
    getMonthlyReport: (year: number, month: number) =>
        apiClient.get<MonthlyReport>(`/reports/monthly?year=${year}&month=${month}`),

    getDailyReport: (date: string) =>
        apiClient.get<DailyReport>(`/reports/daily?date=${date}`),

    getDepartmentReport: (filter: ReportFilter) =>
        apiClient.post<DepartmentSummary[]>('/reports/department', filter),

    exportExcel: (filter: ReportFilter) =>
        apiClient.post<{ downloadUrl: string }>('/reports/export', filter),
};
