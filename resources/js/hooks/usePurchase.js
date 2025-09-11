import { useState } from 'react';
import { useTransaction } from './useTransaction';

export const usePurchase = (token, service, currentBalance) => {
    const [isLoading, setIsLoading] = useState(false);
    const { createTransaction } = useTransaction(token);

    const performPurchase = async () => {
        setIsLoading(true);
        try {
            const response = await createTransaction(service?.service_code);
            return response;
        } catch (error) {
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const canPurchase = () => {
        return currentBalance >= (service?.service_tariff || 0);
    };

    return {
        isLoading,
        performPurchase,
        canPurchase
    };
};
