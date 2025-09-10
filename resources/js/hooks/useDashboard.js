import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { dashboardService } from '../services/dashboardService';

export const useDashboard = (
    token,
    initialProfileData,
    initialBalanceData,
    initialServiceData,
    initialBannerData
) => {
    const [apiToken, setApiToken] = useState(null);
    const [profileData, setProfileData] = useState(initialProfileData);
    const [services, setServices] = useState(initialServiceData || []);
    const [banners, setBanners] = useState(initialBannerData || []);
    const [balance, setBalance] = useState({
        amount: initialBalanceData?.balance || 0,
        isVisible: false,
        toggleVisibility: () => setBalance(prev => ({ ...prev, isVisible: !prev.isVisible }))
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('api_token') || token;

        if (!storedToken) {
            router.visit('/login');
            return;
        }

        setApiToken(storedToken);

        // If no initial data, fetch from API
        if (!initialProfileData || !initialBalanceData || !initialServiceData || !initialBannerData) {
            fetchDashboardData(storedToken);
        }
    }, [token, initialProfileData, initialBalanceData, initialServiceData, initialBannerData]);

    const fetchDashboardData = async (authToken) => {
        try {
            setLoading(true);
            setError(null);

            const data = await dashboardService.fetchAllData(authToken);

            // Update state with fetched data
            if (data.profile) {
                setProfileData(data.profile);
            }

            if (data.balance !== null) {
                setBalance(prev => ({
                    ...prev,
                    amount: data.balance
                }));
            }

            if (data.services) {
                setServices(data.services);
            }

            if (data.banners) {
                setBanners(data.banners);
            }

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setError('Gagal memuat data dashboard. Silakan coba lagi.');

            // If token is invalid, redirect to login
            if (error.response?.status === 401) {
                localStorage.removeItem('api_token');
                router.visit('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const refreshData = () => {
        if (apiToken) {
            fetchDashboardData(apiToken);
        }
    };

    return {
        apiToken,
        profileData,
        setProfileData,
        services,
        setServices,
        banners,
        setBanners,
        balance,
        setBalance,
        loading,
        error,
        refreshData,
        fetchDashboardData
    };
};
