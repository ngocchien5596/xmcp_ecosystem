import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { accountApi } from './api';
import { CreateAccountRequest } from './types';

export const useAccounts = () => {
    return useQuery({
        queryKey: ['accounts'],
        queryFn: accountApi.getAccounts,
    });
};

export const useCreateAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateAccountRequest) => accountApi.createAccount(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['accounts'] });
        },
    });
};
