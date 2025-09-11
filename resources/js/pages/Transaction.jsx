import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProfileSection from '../components/ProfileSection';
import { useBalance } from '../hooks/useBalance';
import { useTransaction } from '../hooks/useTransaction';
import { formatCurrency } from '../utils/currencyUtils';
import { formatDate } from '../utils/dateUtils';
import { getTransactionIcon, getTransactionColor, getTransactionDescription } from '../utils/transactionUtils';

const Transaction = ({ token, profile, balance, transactions: initialTransactions }) => {
    const {
        currentBalance,
        showBalance,
        toggleBalanceVisibility
    } = useBalance(balance?.balance ?? 0);

    const {
        transactions,
        isLoading,
        hasMore,
        loadMoreTransactions
    } = useTransaction(token, initialTransactions);

    const balanceProps = {
        amount: currentBalance,
        isVisible: showBalance,
        toggleVisibility: toggleBalanceVisibility
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <ProfileSection profileData={profile} balance={balanceProps} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6 w-305">
                        <h2 className="text-lg font-medium text-gray-800">Semua Transaksi</h2>

                        <div className="space-y-4">
                            {transactions.map((transaction, index) => (
                                <div
                                    key={`transaction-${transaction.invoice_number || index}-${index}`}
                                    className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                                >
                                    <div className="flex flex-col">
                                        <div className="flex items-center space-x-2">
                                            <span className={`text-xl font-medium ${getTransactionColor(transaction.transaction_type)}`}>
                                                {getTransactionIcon(transaction.transaction_type)}
                                            </span>
                                            <span className={`text-lg font-medium ${getTransactionColor(transaction.transaction_type)}`}>
                                                Rp.{formatCurrency(transaction.total_amount || 0)}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {formatDate(transaction.created_on)}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm text-gray-800 font-medium">
                                            {getTransactionDescription(transaction)}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {hasMore && (
                                <div className="text-center pt-4">
                                    <button
                                        onClick={loadMoreTransactions}
                                        disabled={isLoading}
                                        className="text-red-500 text-sm font-medium hover:text-red-600 disabled:opacity-50"
                                    >
                                        {isLoading ? 'Loading...' : 'Show more'}
                                    </button>
                                </div>
                            )}

                            {!hasMore && transactions.length > 0 && (
                                <div className="text-center pt-4">
                                    <p className="text-gray-500 text-sm">Tidak ada transaksi lagi</p>
                                </div>
                            )}

                            {transactions.length === 0 && (
                                <div className="text-center py-8">
                                    <p className="text-gray-500">Belum ada transaksi</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hidden lg:block"></div>
                </div>
            </main>
        </div>
    );
};

export default Transaction;
