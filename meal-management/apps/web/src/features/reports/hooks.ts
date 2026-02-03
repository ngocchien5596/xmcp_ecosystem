
import { useQuery } from '@tanstack/react-query';
import { reportsApi } from './api';

export const useReportSummary = (startDate: string, endDate: string, search?: string) => {
    return useQuery({
        queryKey: ['reports', startDate, endDate, search],
        queryFn: () => {
            console.log('📡 Fetching Reports:', { startDate, endDate, search });
            return reportsApi.getSummary(startDate, endDate, search);
        },
        select: (data) => data.data.data // Flatten the response
    });
};
