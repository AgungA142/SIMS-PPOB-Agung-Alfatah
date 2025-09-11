import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from '@inertiajs/react';
import axios from 'axios';
import { loginSchema } from '../schemas/authSchema';
import { authService } from '../services/authService';

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Modal states
    const [modal, setModal] = useState({
        isOpen: false,
        type: 'info',
        title: '',
        message: '',
        confirmText: 'OK',
        onConfirm: null
    });

    // React Hook Form setup with Zod resolver
    const form = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    const { register, handleSubmit, formState: { errors }, clearErrors, setError } = form;

    // Setup axios defaults
    useEffect(() => {
        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        if (token) {
            axios.defaults.headers.common['X-CSRF-TOKEN'] = token;
        }

        axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
        axios.defaults.headers.common['Accept'] = 'application/json';
        axios.defaults.headers.common['Content-Type'] = 'application/json';
    }, []);

    const showSuccessModal = (message, token) => {
        setModal({
            isOpen: true,
            type: 'success',
            title: 'Berhasil!',
            message: message,
            confirmText: 'Lanjut ke Dashboard',
            onConfirm: () => {
                setModal(prev => ({ ...prev, isOpen: false }));

                // Store token in localStorage for client-side access
                if (token) {
                    localStorage.setItem('api_token', token);
                    console.log('Token stored in localStorage:', token);
                }

                // Use router.visit to maintain session
                router.visit('/dashboard');
            }
        });
    };

    const showErrorModal = (message) => {
        setModal({
            isOpen: true,
            type: 'error',
            title: 'Terjadi Kesalahan',
            message: message,
            confirmText: 'Tutup',
            onConfirm: () => setModal(prev => ({ ...prev, isOpen: false }))
        });
    };

    const closeModal = () => {
        setModal(prev => ({ ...prev, isOpen: false }));
    };

    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const response = await authService.login({
                email: data.email,
                password: data.password
            });

            console.log('Login Response:', response);

            if (response && response.success) {
                const token = response.token;
                console.log('Login successful, token received:', token);

                showSuccessModal(
                    response.message || 'Login berhasil!',
                    token
                );
            } else {
                console.error('Login response invalid:', response);
                showErrorModal('Login berhasil tetapi terjadi kesalahan dalam response');
            }

        } catch (error) {
            console.error('Login error:', error);
            handleLoginError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLoginError = (error) => {
        if (error.response) {
            const { status, data } = error.response;

            if (status === 422) {
                handleValidationErrors(data.errors || {});
            } else if (status === 401) {
                // Unauthorized - Username atau password salah
                const errorMessage = data.message || 'Email atau password salah';
                setError('password', {
                    type: 'server',
                    message: errorMessage
                });
            } else if (status === 419) {
                showErrorModal('Session telah berakhir. Silakan refresh halaman dan coba lagi.');
            } else {
                const errorMessage = data.message || `Terjadi kesalahan server (${status})`;
                showErrorModal(errorMessage);
            }
        } else if (error.request) {
            showErrorModal('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
        } else {
            showErrorModal('Terjadi kesalahan yang tidak diketahui.');
        }
    };

    const handleValidationErrors = (validationErrors) => {
        // Map server validation errors to form fields
        Object.keys(validationErrors).forEach(field => {
            if (['email', 'password'].includes(field)) {
                const errorMessage = Array.isArray(validationErrors[field])
                    ? validationErrors[field][0]
                    : validationErrors[field];

                setError(field, {
                    type: 'server',
                    message: errorMessage
                });
            }
        });

        // Handle login-specific errors
        if (validationErrors.login) {
            const errorMessage = Array.isArray(validationErrors.login)
                ? validationErrors.login[0]
                : validationErrors.login;

            setError('password', {
                type: 'server',
                message: errorMessage
            });
        } else {
            // Check if there are no field errors but other validation errors exist
            const fieldErrors = ['email', 'password'];
            const hasFieldErrors = fieldErrors.some(field => validationErrors[field]);

            if (!hasFieldErrors && Object.keys(validationErrors).length > 0) {
                const firstError = Object.values(validationErrors)[0];
                const errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
                showErrorModal(errorMessage);
            }
        }
    };

    const handleInputChange = (fieldName) => {
        if (errors[fieldName]) {
            clearErrors(fieldName);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return {
        // Form
        register,
        handleSubmit,
        errors,
        onSubmit,
        handleInputChange,

        // Loading state
        loading,

        // Password visibility
        showPassword,
        togglePasswordVisibility,

        // Modal
        modal,
        closeModal
    };
};
