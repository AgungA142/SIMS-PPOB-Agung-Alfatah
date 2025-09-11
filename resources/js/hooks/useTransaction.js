import { useState, useEffect } from 'react';
import { transactionService } from '../services/transactionService';

export const useTransaction = (token, initialTransactions = []) => {
    const [transactions, setTransactions] = useState(initialTransactions);
    const [limit] = useState(5);
    const [offset, setOffset] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMoreTransactions = async () => {
        if (isLoading || !hasMore) return;

        setIsLoading(true);
        try {
            const response = await transactionService.getHistory(token, limit, offset + limit);

            if (response && response.status === 0) {
                const newTransactions = response.data.records || [];

                if (newTransactions.length === 0) {
                    setHasMore(false);
                } else {
                    setTransactions(prev => [...prev, ...newTransactions]);
                    setOffset(prev => prev + limit);
                }
            }
        } catch (error) {
            console.error('Error loading more transactions:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const createTransaction = async (serviceCode) => {
        try {
            const response = await transactionService.createTransaction(token, serviceCode);
            return response;
        } catch (error) {
            throw error;
        }
    };

    return {
        transactions,
        isLoading,
        hasMore,
        loadMoreTransactions,
        createTransaction
    };
};
