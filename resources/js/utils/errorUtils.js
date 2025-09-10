import { router } from '@inertiajs/react';

export const handleApiError = (error, setError) => {
    console.error('API Error:', error);

    if (error.response) {
        const { status, data } = error.response;

        switch (status) {
            case 401:
                // Unauthorized - redirect to login
                localStorage.removeItem('api_token');
                router.visit('/login');
                break;
            case 403:
                setError('Anda tidak memiliki izin untuk mengakses data ini.');
                break;
            case 404:
                setError('Data tidak ditemukan.');
                break;
            case 500:
                setError('Terjadi kesalahan pada server. Silakan coba lagi nanti.');
                break;
            default:
                setError(data?.message || 'Terjadi kesalahan. Silakan coba lagi.');
        }
    } else if (error.request) {
        setError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
    } else {
        setError('Terjadi kesalahan yang tidak terduga. Silakan coba lagi.');
    }
};

export const clearError = (setError) => {
    setError(null);
};
