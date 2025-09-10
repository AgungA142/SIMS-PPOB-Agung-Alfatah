import React from 'react';
import Navbar from '../components/Navbar';
import ProfileSection from '../components/ProfileSection';
import ServicesSection from '../components/ServicesSection';
import BannerSection from '../components/BannerSection';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import LoadingAlert from '../components/LoadingAlert';
import { useDashboard } from '../hooks/useDashboard';

const Dashboard = ({
    token,
    profileData: initialProfileData,
    balanceData: initialBalanceData,
    serviceData: initialServiceData,
    bannerData: initialBannerData
}) => {
    const {
        apiToken,
        profileData,
        services,
        banners,
        balance,
        loading,
        error,
        refreshData
    } = useDashboard(
        token,
        initialProfileData,
        initialBalanceData,
        initialServiceData,
        initialBannerData
    );

    if (!apiToken) {
        return <LoadingSpinner message="Memuat..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <ErrorAlert
                error={error}
                onRetry={refreshData}
                onDismiss={() => setError(null)}
            />

            {loading && <LoadingAlert message="Memuat data..." />}

            <ProfileSection profileData={profileData} balance={balance} />
            <ServicesSection services={services} />
            <BannerSection banners={banners} />
        </div>
    );
};

export default Dashboard;
