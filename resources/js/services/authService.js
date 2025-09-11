import axios from 'axios';

const createHeaders = () => ({
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json',
    'Content-Type': 'application/json'
});

export const authService = {
    async register(userData) {
        const response = await axios.post('/register', userData, {
            headers: createHeaders()
        });
        return response.data;
    },

    async login(credentials) {
        const response = await axios.post('/login', credentials, {
            headers: createHeaders()
        });
        return response.data;
    },

    async logout() {
        const response = await axios.post('/logout', {}, {
            headers: createHeaders()
        });
        return response.data;
    },
};
