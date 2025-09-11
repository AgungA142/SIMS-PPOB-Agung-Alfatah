export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID').format(amount);
};

export const parseCurrency = (currencyString) => {
    return parseInt(currencyString.replace(/\D/g, '')) || 0;
};
