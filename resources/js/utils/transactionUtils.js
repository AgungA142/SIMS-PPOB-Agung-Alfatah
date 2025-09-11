export const getTransactionIcon = (transactionType) => {
    return transactionType === 'TOPUP' ? '+' : '−';
};

export const getTransactionColor = (transactionType) => {
    return transactionType === 'TOPUP' ? 'text-green-500' : 'text-red-500';
};

export const getTransactionDescription = (transaction) => {
    if (transaction.transaction_type === 'TOPUP') {
        return 'Top Up Saldo';
    }
    return transaction.description || transaction.service_name || 'Pembayaran';
};
