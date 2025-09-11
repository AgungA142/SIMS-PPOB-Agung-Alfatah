import { useState, useEffect } from 'react';

export const useBalance = (initialBalance = 0) => {
    const [currentBalance, setCurrentBalance] = useState(initialBalance);
    const [showBalance, setShowBalance] = useState(false);

    useEffect(() => {
        setCurrentBalance(initialBalance);
    }, [initialBalance]);

    const toggleBalanceVisibility = () => {
        setShowBalance(!showBalance);
    };

    const updateBalance = (newBalance) => {
        setCurrentBalance(newBalance);
        setShowBalance(true);
    };

    return {
        currentBalance,
        showBalance,
        toggleBalanceVisibility,
        updateBalance
    };
};
