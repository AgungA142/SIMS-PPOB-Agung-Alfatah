import React from 'react';

const LoadingAlert = ({ message = 'Memuat data...' }) => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    <p className="ml-3 text-sm text-blue-800">{message}</p>
                </div>
            </div>
        </div>
    );
};

export default LoadingAlert;
