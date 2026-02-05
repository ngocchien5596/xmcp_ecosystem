import { api } from '@/lib/api';

export interface MealEvent {
    id: string;
    mealDate: string;
    mealType: 'LUNCH' | 'DINNER';
    status: 'DRAFT' | 'IN_PROGRESS' | 'COMPLETED';
    qrToken?: string;
    startedAt?: string;
    endedAt?: string;
    _count?: {
        registrations: number;
        guests: number;
        reviews: number;
    };
    menuItems?: MenuItem[];
    reviews?: MealReview[];
}

export interface MealReview {
    id: string;
    mealEventId: string;
    employeeId: string;
    comment: string;
    images?: any;
    isAnonymous: boolean;
    createdAt: string;
    employee?: {
        fullName: string;
        employeeCode: string;
    };
}

export interface Ingredient {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    totalPrice: number;
}

export interface MenuItem {
    id: string;
    name: string;
}

export interface Guest {
    id: string;
    fullName: string;
    note?: string;
    qrToken: string;
}

export interface Registration {
    id: string;
    isCancelled: boolean;
    employee: {
        id: string;
        fullName: string;
        employeeCode: string;
        department: { name: string };
        position: { name: string };
    };
}

export interface CheckinLog {
    id: string;
    checkinTime: string;
    method: 'QR_SCAN' | 'MANUAL' | 'SELF_SCAN';
    employee?: {
        fullName: string;
        employeeCode: string;
    };
    guest?: {
        fullName: string;
    };
}

export interface MealDetail extends MealEvent {
    ingredients: Ingredient[];
    menuItems: MenuItem[];
    guests: Guest[];
    registrations: Registration[];
    checkins: CheckinLog[];
    reviews: MealReview[];
}

export const mealsApi = {
    getMeals: (startDate?: string, endDate?: string) =>
        api.get<{ data: MealEvent[] }>('/meals', { params: { startDate, endDate } })
            .then((res: any) => res.data as MealEvent[]),

    getMealDetail: (id: string) =>
        api.get<{ data: MealDetail }>(`/meals/${id}`)
            .then((res: any) => res.data as MealDetail),

    createMeal: (data: { mealDate: string; mealType: 'LUNCH' | 'DINNER' }) =>
        api.post<{ data: MealEvent }>('/meals', data)
            .then((res: any) => res.data as MealEvent),

    updateMeal: (id: string, data: { mealDate?: string; mealType?: 'LUNCH' | 'DINNER' }) =>
        api.patch<{ data: MealEvent }>(`/meals/${id}`, data)
            .then((res: any) => res.data as MealEvent),

    startMeal: (id: string) =>
        api.post<{ data: MealEvent }>(`/meals/${id}/start`)
            .then((res: any) => res.data as MealEvent),

    endMeal: (id: string) =>
        api.post<{ data: MealEvent }>(`/meals/${id}/end`)
            .then((res: any) => res.data as MealEvent),

    // Ingredients
    // Ingredients
    addIngredient: (mealId: string, data: Omit<Ingredient, 'id' | 'totalPrice'>) =>
        api.post(`/meals/${mealId}/ingredients`, data)
            .then((res: any) => res.data as Ingredient),

    updateIngredient: (id: string, data: Partial<Omit<Ingredient, 'id' | 'totalPrice'>>) =>
        api.patch(`/meals/ingredients/${id}`, data)
            .then((res: any) => res.data as Ingredient),

    deleteIngredient: (id: string) =>
        api.delete(`/meals/ingredients/${id}`)
            .then((res: any) => res.data as { success: boolean; message: string }),

    // Menu Items
    addMenuItem: (mealId: string, name: string) =>
        api.post(`/meals/${mealId}/menu-items`, { name })
            .then((res: any) => res.data as MenuItem),

    deleteMenuItem: (id: string) =>
        api.delete(`/meals/menu-items/${id}`)
            .then((res: any) => res.data as { success: boolean; message: string }),

    // Guests
    addGuest: (mealId: string, data: { fullName: string; note?: string }) =>
        api.post(`/meals/${mealId}/guests`, data)
            .then((res: any) => res.data as Guest),

    deleteGuest: (id: string) =>
        api.delete(`/meals/guests/${id}`)
            .then((res: any) => res.data as { success: boolean; message: string }),

    updateGuest: (id: string, data: { fullName?: string; note?: string }) =>
        api.patch(`/meals/guests/${id}`, data)
            .then((res: any) => res.data as Guest),

    toggleRegistration: (id: string) =>
        api.post<{ data: Registration }>(`/meals/registrations/${id}/toggle`)
            .then((res: any) => res.data as Registration),
};
