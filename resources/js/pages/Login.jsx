import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import Modal from '../components/Modal';
import { loginSchema } from '../schemas/authSchema';

const Login = () => {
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
    const {
        register,
        handleSubmit,
        formState: { errors },
        clearErrors,
        setError,
        watch
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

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
            const response = await axios.post('/login', {
                email: data.email,
                password: data.password
            });

            // Debug: Log response
            console.log('Login Response:', response.data);

            // Login successful
            if (response.data && response.data.success) {
                const token = response.data.token;
                console.log('Login successful, token received:', token);

                showSuccessModal(
                    response.data.message || 'Login berhasil!',
                    token
                );
            } else {
                console.error('Login response invalid:', response.data);
                showErrorModal('Login berhasil tetapi terjadi kesalahan dalam response');
            }

        } catch (error) {
            console.error('Login error:', error);

            if (error.response) {
                // Server responded with error status
                const { status, data } = error.response;

                if (status === 422) {
                    // Validation errors from server
                    const validationErrors = data.errors || {};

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

                    // Show modal only for general login errors (not field-specific)
                    if (validationErrors.login) {
                        const errorMessage = Array.isArray(validationErrors.login)
                            ? validationErrors.login[0]
                            : validationErrors.login;

                        // Don't show modal for authentication errors, set as form error instead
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

                } else if (status === 401) {
                    // Unauthorized - Username atau password salah
                    // Don't show modal, set as password field error
                    const errorMessage = data.message || 'Email atau password salah';
                    setError('password', {
                        type: 'server',
                        message: errorMessage
                    });

                } else if (status === 419) {
                    // CSRF token mismatch - show modal for this
                    showErrorModal('Session telah berakhir. Silakan refresh halaman dan coba lagi.');
                } else {
                    // Other server errors - show modal
                    const errorMessage = data.message || `Terjadi kesalahan server (${status})`;
                    showErrorModal(errorMessage);
                }
            } else if (error.request) {
                // Network error - show modal
                showErrorModal('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
            } else {
                // Other errors - show modal
                showErrorModal('Terjadi kesalahan yang tidak diketahui.');
            }
        } finally {
            setLoading(false);
        }
    };

    // Handle input change to clear errors
    const handleInputChange = (fieldName) => {
        if (errors[fieldName]) {
            clearErrors(fieldName);
        }
    };

    return (
        <div className="h-screen flex overflow-hidden">
            {/* Left side - Form */}
            <div className="flex-1 flex items-center justify-center px-8 overflow-y-auto">
                <div className="w-full max-w-sm">
                    {/* Logo and Title */}
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-6 h-6 bg-red-500 rounded-sm flex items-center justify-center text-white font-bold text-sm mr-2">
                                <img src="storage/assets/images/logo.png" alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-lg font-semibold">SIMS PPOB</span>
                        </div>
                        <h1 className="text-xl font-normal text-gray-700 mb-1">
                            Masuk atau buat akun
                        </h1>
                        <h1 className="text-xl font-normal text-gray-700 mb-8">
                            untuk memulai
                        </h1>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Email Input */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                @
                            </span>
                            <input
                                type="email"
                                placeholder="masukan email anda"
                                {...register('email', {
                                    onChange: () => handleInputChange('email')
                                })}
                                className={`w-full pl-10 pr-4 py-2.5 border rounded focus:outline-none focus:ring-1 text-sm ${
                                    errors.email
                                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                                        : 'border-gray-300 focus:ring-gray-400 focus:border-gray-400'
                                }`}
                            />
                            {errors.email && (
                                <p className="absolute -bottom-5 left-0 text-red-500 text-xs z-20 bg-white">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password Input */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                🔒
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="masukan password anda"
                                {...register('password', {
                                    onChange: () => handleInputChange('password')
                                })}
                                className={`w-full pl-10 pr-12 py-2.5 border rounded focus:outline-none focus:ring-1 text-sm ${
                                    errors.password
                                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                                        : 'border-gray-300 focus:ring-gray-400 focus:border-gray-400'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10"
                            >
                                {showPassword ?
                                    <img src="https://img.icons8.com/?size=100&id=100236&format=png&color=000000" alt="Hide Password" className="w-4 h-4" /> :
                                    <img src="https://img.icons8.com/?size=100&id=60022&format=png&color=000000" alt="Show Password" className="w-4 h-4" />
                                }
                            </button>
                            {errors.password && (
                                <p className="absolute -bottom-5 left-0 text-red-500 text-xs z-20 bg-white">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-2.5 rounded font-medium text-sm mt-6 transition duration-300 ${
                                loading
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-red-500 text-white hover:bg-red-600'
                            }`}
                        >
                            {loading ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    {/* Register Link */}
                    <div className="text-center mt-4">
                        <span className="text-gray-600 text-sm">belum punya akun? registrasi </span>
                        <a href="/register" className="text-red-500 hover:underline font-medium text-sm">
                            di sini
                        </a>
                    </div>
                </div>
            </div>

            {/* Right side - Illustration */}
            <div className="hidden lg:flex lg:w-1/2 items-center justify-center h-full">
                <img
                    src="storage/assets/images/Illustrasi Login.png"
                    alt="Login Illustration"
                />
            </div>

            {/* Modal */}
            <Modal
                isOpen={modal.isOpen}
                onClose={closeModal}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                confirmText={modal.confirmText}
                onConfirm={modal.onConfirm}
            />
        </div>
    );
};

export default Login;
