'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout';
import { useAuthStore } from '@/features/auth';

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { user, isAuthenticated, checkAuth } = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        // Redirect to login if not authenticated
        // Uncomment in production:
        // if (!isAuthenticated) {
        //     router.push('/login');
        // }
    }, [isAuthenticated, router]);

    return (
        <AppShell
            user={user ? { fullName: user.fullName, employeeCode: user.employeeCode } : undefined}
        >
            {children}
        </AppShell>
    );
}
