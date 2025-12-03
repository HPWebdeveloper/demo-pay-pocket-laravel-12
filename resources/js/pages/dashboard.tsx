import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

type DashboardProps = {
    balance: number;
    status?: string;
};

export default function Dashboard({ balance, status }: DashboardProps) {
    const handleDeposit = (walletType: string) => {
        router.post(
            '/wallet/deposit',
            {
                type: walletType,
            },
            {
                preserveScroll: true,
            },
        );
    };

    const handlePay = () => {
        router.post(
            '/wallet/pay',
            {},
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4">
                {/* Status Message */}
                {status && (
                    <div className="rounded-lg bg-green-50 p-4 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        {status}
                    </div>
                )}

                {/* Wallet Balance Card */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-white shadow-sm dark:border-sidebar-border dark:bg-gray-800">
                    <div className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            Wallet Management
                        </h2>
                        <div className="mt-4">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Total Balance
                            </p>
                            <p className="mt-2 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                                ${balance.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Deposit Actions */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-white shadow-sm dark:border-sidebar-border dark:bg-gray-800">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Deposit Funds
                        </h3>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                            Add $200 to your wallets
                        </p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => handleDeposit('wallet_1')}
                                className="flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 focus:outline-none disabled:opacity-50 sm:w-auto"
                            >
                                Deposit to Wallet 1
                            </button>
                            <button
                                type="button"
                                onClick={() => handleDeposit('wallet_2')}
                                className="flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 focus:outline-none disabled:opacity-50 sm:w-auto"
                            >
                                Deposit to Wallet 2
                            </button>
                        </div>
                    </div>
                </div>

                {/* Payment Action */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-white shadow-sm dark:border-sidebar-border dark:bg-gray-800">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Make Payment
                        </h3>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                            Pay $100 from your wallets
                        </p>
                        <div className="mt-6">
                            <button
                                type="button"
                                onClick={handlePay}
                                className="flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 focus:outline-none disabled:opacity-50 sm:w-auto"
                            >
                                Pay $100
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
