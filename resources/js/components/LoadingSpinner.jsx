import React from 'react';

const LoadingSpinner = ({ message = 'Memuat...', size = 'medium' }) => {
    const sizeClasses = {
        small: 'h-4 w-4',
        medium: 'h-12 w-12',
        large: 'h-16 w-16'
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <div className={`animate-spin rounded-full ${sizeClasses[size]} border-b-2 border-red-500 mx-auto`}></div>
                <p className="mt-4 text-gray-600">{message}</p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
