export const handleAuthError = (error, setError, showErrorModal) => {
    if (error.response) {
        const { status, data } = error.response;

        switch (status) {
            case 422:
                return handleValidationErrors(data.errors || {}, setError, showErrorModal);
            case 401:
                setError('password', {
                    type: 'server',
                    message: data.message || 'Email atau password salah'
                });
                break;
            case 419:
                showErrorModal('Session telah berakhir. Silakan refresh halaman dan coba lagi.');
                break;
            default:
                showErrorModal(data.message || `Terjadi kesalahan server (${status})`);
        }
    } else if (error.request) {
        showErrorModal('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
    } else {
        showErrorModal('Terjadi kesalahan yang tidak diketahui.');
    }
};

export const handleValidationErrors = (validationErrors, setError, showErrorModal) => {
    // Map server validation errors to form fields
    Object.keys(validationErrors).forEach(field => {
        if (['email', 'password', 'first_name', 'last_name'].includes(field)) {
            const errorMessage = Array.isArray(validationErrors[field])
                ? validationErrors[field][0]
                : validationErrors[field];

            setError(field, {
                type: 'server',
                message: errorMessage
            });
        }
    });

    // Handle general errors
    if (validationErrors.login || validationErrors.registration) {
        const errorMessage = Array.isArray(validationErrors.login || validationErrors.registration)
            ? (validationErrors.login || validationErrors.registration)[0]
            : (validationErrors.login || validationErrors.registration);

        setError('password', {
            type: 'server',
            message: errorMessage
        });
    } else {
        // Check if there are no field errors but other validation errors exist
        const fieldErrors = ['email', 'password', 'first_name', 'last_name'];
        const hasFieldErrors = fieldErrors.some(field => validationErrors[field]);

        if (!hasFieldErrors && Object.keys(validationErrors).length > 0) {
            const firstError = Object.values(validationErrors)[0];
            const errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
            showErrorModal(errorMessage);
        }
    }
};

export const storeAuthToken = (token) => {
    if (token) {
        localStorage.setItem('api_token', token);
        console.log('Token stored in localStorage:', token);
    }
};

export const removeAuthToken = () => {
    localStorage.removeItem('api_token');
};
