
import api from '@/lib/api';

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
    getSummary: (startDate: string, endDate: string, search?: string) => {
        return api.get<{ success: boolean; data: ReportResponse }>('/reports/summary', {
            params: { startDate, endDate, search }
        });
    }
};
