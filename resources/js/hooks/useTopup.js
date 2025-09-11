import { useState } from 'react';
import { topupService } from '../services/topupService';

export const useTopup = (token) => {
    const [amount, setAmount] = useState('');
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const predefinedAmounts = [
        { label: 'Rp10.000', value: 10000 },
        { label: 'Rp20.000', value: 20000 },
        { label: 'Rp50.000', value: 50000 },
        { label: 'Rp100.000', value: 100000 },
        { label: 'Rp250.000', value: 250000 },
        { label: 'Rp500.000', value: 500000 }
    ];

    const validateAmount = (value) => {
        const numValue = parseInt(value);
        const newErrors = {};

        if (!value || value.trim() === '') {
            newErrors.amount = 'Nominal top up harus diisi';
        } else if (isNaN(numValue)) {
            newErrors.amount = 'Nominal harus berupa angka';
        } else if (numValue < 10000) {
            newErrors.amount = 'Nominal top up minimal Rp 10.000';
        } else if (numValue > 1000000) {
            newErrors.amount = 'Nominal top up maksimal Rp 1.000.000';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleAmountSelect = (value) => {
        setAmount(value.toString());
        setSelectedAmount(value);
        validateAmount(value.toString());
    };

    const handleInputChange = (value) => {
        setAmount(value);
        setSelectedAmount(null);

        if (value) {
            validateAmount(value);
        } else {
            setErrors({});
        }
    };

    const performTopup = async () => {
        setIsLoading(true);
        try {
            const response = await topupService.topup(token, parseInt(amount));
            return response;
        } catch (error) {
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setAmount('');
        setSelectedAmount(null);
        setErrors({});
    };

    const isValidAmount = amount && parseInt(amount) >= 10000 && parseInt(amount) <= 1000000 && !errors.amount;

    return {
        amount,
        selectedAmount,
        errors,
        isLoading,
        predefinedAmounts,
        isValidAmount,
        handleAmountSelect,
        handleInputChange,
        performTopup,
        resetForm,
        validateAmount
    };
};
