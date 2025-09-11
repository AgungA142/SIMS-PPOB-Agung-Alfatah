import axios from 'axios';

export const topupService = {
    topup: async (token, amount) => {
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

        const response = await axios.post('/topup', {
            top_up_amount: amount
        }, config);
        return response.data;
    }
};
