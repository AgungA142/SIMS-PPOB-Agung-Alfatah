import React from 'react';
import Modal from '../components/Modal';
import AuthLayout from '../components/layouts/AuthLayout';
import FormField from '../components/forms/FormField';
import { useLogin } from '../hooks/useLogin';

const Login = () => {
    const {
        register,
        handleSubmit,
        errors,
        onSubmit,
        handleInputChange,
        loading,
        showPassword,
        togglePasswordVisibility,
        modal,
        closeModal
    } = useLogin();

    return (
        <AuthLayout
            title="Masuk atau buat akun"
            subtitle="untuk memulai"
            illustration="storage/assets/images/Illustrasi Login.png"
            illustrationAlt="Login Illustration"
        >
            {/* Login Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email Input */}
                <FormField
                    type="email"
                    placeholder="masukan email anda"
                    icon="@"
                    register={{
                        ...register('email', {
                            onChange: () => handleInputChange('email')
                        })
                    }}
                    error={errors.email}
                />

                {/* Password Input */}
                <FormField
                    type="password"
                    placeholder="masukan password anda"
                    icon="🔒"
                    register={{
                        ...register('password', {
                            onChange: () => handleInputChange('password')
                        })
                    }}
                    error={errors.password}
                    showPassword={showPassword}
                    onTogglePassword={togglePasswordVisibility}
                />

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
        </AuthLayout>
    );
};

export default Login;
