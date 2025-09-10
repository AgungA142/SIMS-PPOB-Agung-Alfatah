import axios from 'axios';

const getApiUrl = () => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL || process.env.MIX_API_BASE_URL;
    if (!apiUrl) {
        throw new Error('API URL not configured');
    }
    return apiUrl;
};

const createAxiosConfig = (authToken) => ({
    headers: {
        'Authorization': `Bearer ${authToken}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 seconds timeout
});

const processApiResponse = (response, fallbackValue = null) => {
    if (response.status === 'fulfilled' && response.value.data.status === 0) {
        return response.value.data.data;
    }
    console.warn('API call failed:', response.reason || response.value);
    return fallbackValue;
};

export const dashboardService = {
    async fetchProfile(authToken) {
        const apiUrl = getApiUrl();
        const config = createAxiosConfig(authToken);

        const response = await axios.get(`${apiUrl}/profile`, config);
        return response.data;
    },

    async fetchBalance(authToken) {
        const apiUrl = getApiUrl();
        const config = createAxiosConfig(authToken);

        const response = await axios.get(`${apiUrl}/balance`, config);
        return response.data;
    },

    async fetchServices(authToken) {
        const apiUrl = getApiUrl();
        const config = createAxiosConfig(authToken);

        const response = await axios.get(`${apiUrl}/services`, config);
        return response.data;
    },

    async fetchBanners(authToken) {
        const apiUrl = getApiUrl();
        const config = createAxiosConfig(authToken);

        const response = await axios.get(`${apiUrl}/banner`, config);
        return response.data;
    },

    async fetchAllData(authToken) {
        const apiUrl = getApiUrl();
        const config = createAxiosConfig(authToken);

        // Fetch all data concurrently
        const [profileResponse, balanceResponse, servicesResponse, bannersResponse] = await Promise.allSettled([
            axios.get(`${apiUrl}/profile`, config),
            axios.get(`${apiUrl}/balance`, config),
            axios.get(`${apiUrl}/services`, config),
            axios.get(`${apiUrl}/banner`, config)
        ]);

        return {
            profile: processApiResponse(profileResponse),
            balance: processApiResponse(balanceResponse)?.balance || 0,
            services: processApiResponse(servicesResponse, []),
            banners: processApiResponse(bannersResponse, [])
        };
    }
};
