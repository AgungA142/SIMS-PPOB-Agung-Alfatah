import React from 'react';

const AuthLayout = ({
    title,
    subtitle,
    children,
    illustration = "storage/assets/images/Illustrasi Login.png",
    illustrationAlt = "Illustration"
}) => {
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

                        {title && (
                            <h1 className="text-xl font-normal text-gray-700 mb-1">
                                {title}
                            </h1>
                        )}

                        {subtitle && (
                            <h1 className="text-xl font-normal text-gray-700 mb-8">
                                {subtitle}
                            </h1>
                        )}
                    </div>

                    {children}
                </div>
            </div>

            {/* Right side - Illustration */}
            <div className="hidden lg:flex lg:w-1/2 items-center justify-center h-full">
                <img
                    src={illustration}
                    alt={illustrationAlt}
                />
            </div>
        </div>
    );
};

export default AuthLayout;
