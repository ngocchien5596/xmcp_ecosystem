import { apiClient } from '@/lib/api';
import type { CalendarMonth, MealRegistration, RegisterMealRequest, MealType } from './types';

export const calendarApi = {
    getCalendar: (year: number, month: number) =>
        apiClient.get<CalendarMonth>(`/calendar?year=${year}&month=${month}`),

    getRegistrations: (year: number, month: number) =>
        apiClient.get<MealRegistration[]>(`/registrations?year=${year}&month=${month}`),

    registerMeal: (data: RegisterMealRequest) =>
        apiClient.post<MealRegistration>('/registrations', data),

    cancelMeal: (registrationId: string) =>
        apiClient.delete<void>(`/registrations/${registrationId}`),

    quickRegister: (startDate: string, endDate: string, mealTypes: MealType[]) =>
        apiClient.post<MealRegistration[]>('/registrations/bulk', {
            startDate,
            endDate,
            mealTypes,
        }),
};
