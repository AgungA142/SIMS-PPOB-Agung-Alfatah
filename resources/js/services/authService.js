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

    async forgotPassword(email) {
        const response = await axios.post('/forgot-password', { email }, {
            headers: createHeaders()
        });
        return response.data;
    },

    async resetPassword(token, password, passwordConfirmation) {
        const response = await axios.post('/reset-password', {
            token,
            password,
            password_confirmation: passwordConfirmation
        }, {
            headers: createHeaders()
        });
        return response.data;
    }
};
