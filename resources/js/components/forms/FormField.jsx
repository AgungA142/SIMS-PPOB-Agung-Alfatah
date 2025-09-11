import React from 'react';

const FormField = ({
    type = 'text',
    placeholder,
    icon,
    register,
    error,
    showPassword,
    onTogglePassword,
    className = '',
    ...props
}) => {
    const isPasswordField = type === 'password';
    const inputType = isPasswordField && showPassword ? 'text' : type;

    // Handle both react-hook-form register and regular props
    const inputProps = register ? {
        ...register,
        ...props
    } : props;

    return (
        <div className="relative mb-4">
            {icon && (
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                    {icon}
                </span>
            )}

            <input
                type={inputType}
                placeholder={placeholder}
                {...inputProps}
                className={`w-full pl-10 ${isPasswordField ? 'pr-12' : 'pr-4'} py-2.5 border rounded focus:outline-none focus:ring-1 text-sm ${
                    error
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:ring-gray-400 focus:border-gray-400'
                } ${className}`}
            />

            {isPasswordField && onTogglePassword && (
                <button
                    type="button"
                    onClick={onTogglePassword}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10"
                >
                    {showPassword ? (
                        <img src="https://img.icons8.com/?size=100&id=100236&format=png&color=000000" alt="Hide Password" className="w-4 h-4" />
                    ) : (
                        <img src="https://img.icons8.com/?size=100&id=60022&format=png&color=000000" alt="Show Password" className="w-4 h-4" />
                    )}
                </button>
            )}

            {error && (
                <p className="absolute -bottom-5 left-0 text-red-500 text-xs z-20 bg-white">
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default FormField;
