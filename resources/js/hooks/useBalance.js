import { useState } from 'react';

export const useBalance = (initialAmount = 0) => {
    const [balance, setBalance] = useState({
        amount: initialAmount,
        isVisible: false
    });

    const toggleVisibility = () => {
        setBalance(prev => ({
            ...prev,
            isVisible: !prev.isVisible
        }));
    };

    const updateAmount = (newAmount) => {
        setBalance(prev => ({
            ...prev,
            amount: newAmount
        }));
    };

    const formatBalance = () => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(balance.amount);
    };

    return {
        balance,
        toggleVisibility,
        updateAmount,
        formatBalance,
        isVisible: balance.isVisible,
        amount: balance.amount
    };
};
