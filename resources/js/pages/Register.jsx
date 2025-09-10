import React from 'react';
import Modal from '../components/Modal';
import AuthLayout from '../components/layouts/AuthLayout';
import FormField from '../components/forms/FormField';
import { useRegister } from '../hooks/useRegister';

const Register = () => {
    const {
        register,
        handleSubmit,
        errors,
        onSubmit,
        handleInputChange,
        loading,
        showPassword,
        showConfirmPassword,
        togglePasswordVisibility,
        toggleConfirmPasswordVisibility,
        modal,
        closeModal
    } = useRegister();

    return (
        <AuthLayout
            title="Lengkapi data untuk"
            subtitle="membuat akun"
            illustration="storage/assets/images/Illustrasi Login.png"
            illustrationAlt="Registration Illustration"
        >
            {/* Registration Form */}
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

                {/* First Name Input */}
                <FormField
                    type="text"
                    placeholder="nama depan"
                    icon="👤"
                    register={{
                        ...register('first_name', {
                            onChange: () => handleInputChange('first_name')
                        })
                    }}
                    error={errors.first_name}
                />

                {/* Last Name Input */}
                <FormField
                    type="text"
                    placeholder="nama belakang"
                    icon="👤"
                    register={{
                        ...register('last_name', {
                            onChange: () => handleInputChange('last_name')
                        })
                    }}
                    error={errors.last_name}
                />

                {/* Password Input */}
                <FormField
                    type="password"
                    placeholder="buat password"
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

                {/* Confirm Password Input */}
                <FormField
                    type="password"
                    placeholder="konfirmasi password"
                    icon="🔒"
                    register={{
                        ...register('confirmPassword', {
                            onChange: () => handleInputChange('confirmPassword')
                        })
                    }}
                    error={errors.confirmPassword}
                    showPassword={showConfirmPassword}
                    onTogglePassword={toggleConfirmPasswordVisibility}
                />

                {/* Register Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2.5 rounded font-medium text-sm mt-6 transition duration-300 ${
                        loading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                >
                    {loading ? 'Memproses...' : 'Registrasi'}
                </button>
            </form>

            {/* Login Link */}
            <div className="text-center mt-4">
                <span className="text-gray-600 text-sm">sudah punya akun? login </span>
                <a href="/login" className="text-red-500 hover:underline font-medium text-sm">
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

export default Register;
