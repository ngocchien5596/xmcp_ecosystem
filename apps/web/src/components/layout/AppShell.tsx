'use client';

import { Header } from './Header';
import { LeftMenu } from './LeftMenu';

interface AppShellProps {
    children: React.ReactNode;
    user?: {
        fullName: string;
        employeeCode: string;
    };
}

export function AppShell({ children, user }: AppShellProps) {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header user={user} />
            <div className="flex flex-1">
                <LeftMenu />
                <main className="flex-1 p-6 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
