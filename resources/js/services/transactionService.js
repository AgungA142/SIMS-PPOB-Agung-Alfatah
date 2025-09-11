import axios from 'axios';

export const transactionService = {
    getHistory: async (token, limit = 5, offset = 0) => {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const config = {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                ...(csrfToken && { 'X-CSRF-TOKEN': csrfToken })
            }
        };

        const response = await axios.get(`/transaction/history?limit=${limit}&offset=${offset}`, config);
        return response.data;
    },

    createTransaction: async (token, serviceCode) => {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const config = {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                ...(csrfToken && { 'X-CSRF-TOKEN': csrfToken })
            }
        };

        const response = await axios.post('/transaction', {
            service_code: serviceCode
        }, config);
        return response.data;
    }
};
