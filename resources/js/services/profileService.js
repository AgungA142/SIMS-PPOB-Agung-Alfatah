import axios from 'axios';
import { router } from '@inertiajs/react';

const createHeaders = () => ({
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json'
});

const handleApiError = (error) => {
    if (error.response) {
        const { status, data } = error.response;

        if (status === 401) {
            alert(data.message || 'Sesi telah berakhir. Silakan login kembali.');
            localStorage.removeItem('api_token');
            router.visit('/login');
        } else if (status === 422) {
            if (data.errors) {
                const errorMessages = Object.entries(data.errors)
                    .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
                    .join('\n');
                alert('Data tidak valid:\n' + errorMessages);
            } else {
                alert(data.message || 'Data tidak valid');
            }
        } else {
            alert(data.message || 'Terjadi kesalahan pada server');
        }
    } else if (error.request) {
        alert('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
    } else {
        alert('Terjadi kesalahan. Silakan coba lagi.');
    }
};

export const updateProfileWithImage = async (formData, selectedImage) => {
    const requestData = new FormData();
    requestData.append('_method', 'PUT');
    requestData.append('first_name', formData.first_name.trim());
    requestData.append('last_name', formData.last_name.trim());
    requestData.append('file', selectedImage);

    const response = await axios.post('/profile/update', requestData, {
        headers: createHeaders()
    });

    return response.data;
};

export const updateProfileTextOnly = async (formData) => {
    const requestData = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim()
    };

    const headers = {
        ...createHeaders(),
        'Content-Type': 'application/json'
    };

    const response = await axios.put('/profile/update', requestData, {
        headers: headers
    });

    return response.data;
};

export const updateImageOnly = async (selectedImage) => {
    const formDataToSend = new FormData();
    formDataToSend.append('_method', 'PUT');
    formDataToSend.append('file', selectedImage);

    const response = await axios.post('/profile/image', formDataToSend, {
        headers: createHeaders()
    });

    return response.data;
};

export { handleApiError };
