import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from '@inertiajs/react';
import axios from 'axios';
import { registerSchema } from '../schemas/authSchema';
import { authService } from '../services/authService';

export const useRegister = () => {
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: '',
            first_name: '',
            last_name: '',
            password: '',
            confirmPassword: ''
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

    const showSuccessModal = (message) => {
        setModal({
            isOpen: true,
            type: 'success',
            title: 'Berhasil!',
            message: message,
            confirmText: 'Lanjut ke Login',
            onConfirm: () => {
                setModal(prev => ({ ...prev, isOpen: false }));
                router.visit('/login');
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
            const response = await authService.register({
                email: data.email,
                first_name: data.first_name,
                last_name: data.last_name,
                password: data.password
            });

            if (response && response.success) {
                showSuccessModal(response.message || 'Registrasi berhasil!');
            } else {
                showErrorModal('Registrasi berhasil tetapi terjadi kesalahan dalam response');
            }

        } catch (error) {
            console.error('Registration error:', error);
            handleRegistrationError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegistrationError = (error) => {
        if (error.response) {
            const { status, data } = error.response;

            if (status === 422) {
                handleValidationErrors(data.errors || {});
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
            if (['email', 'first_name', 'last_name', 'password'].includes(field)) {
                const errorMessage = Array.isArray(validationErrors[field])
                    ? validationErrors[field][0]
                    : validationErrors[field];

                setError(field, {
                    type: 'server',
                    message: errorMessage
                });
            }
        });

        // Show modal for general registration errors
        if (validationErrors.registration) {
            const errorMessage = Array.isArray(validationErrors.registration)
                ? validationErrors.registration[0]
                : validationErrors.registration;
            showErrorModal(errorMessage);
        } else {
            // Check if there are no field errors but other validation errors exist
            const fieldErrors = ['email', 'first_name', 'last_name', 'password'];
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

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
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
        showConfirmPassword,
        togglePasswordVisibility,
        toggleConfirmPasswordVisibility,

        // Modal
        modal,
        closeModal
    };
};
