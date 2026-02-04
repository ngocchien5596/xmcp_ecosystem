import { api } from '@/lib/api';
import { format, parseISO } from 'date-fns';

export interface ReportSummary {
    totalMeals: number;
    totalSkipped: number;
    totalCost: number;
    avgPerDay: number;
}

export interface ReportItem {
    id: string;
    empCode: string;
    name: string;
    department: string;
    meals: number;
    eaten: number;
    skipped: number;
    total: number;
}

export interface ReportResponse {
    summary: ReportSummary;
    details: ReportItem[];
}

export const reportsApi = {
    getSummary: (startDate: string, endDate: string, search?: string, departmentId?: string) => {
        return api.get<{ success: boolean; data: ReportResponse }>('/reports/summary', {
            params: { startDate, endDate, search, departmentId }
        });
    },
    exportExcel: async (startDate: string, endDate: string, search?: string, departmentId?: string) => {
        const blobData = await api.get<any>('/reports/export', {
            params: { startDate, endDate, search, departmentId },
            responseType: 'blob'
        });

        // Trigger browser download
        const dStart = format(parseISO(startDate), 'dd-MM-yyyy');
        const dEnd = format(parseISO(endDate), 'dd-MM-yyyy');
        const url = window.URL.createObjectURL(new Blob([blobData] as any));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `Bao-cao-suat-an-${dStart}-${dEnd}.xlsx`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    }
};
