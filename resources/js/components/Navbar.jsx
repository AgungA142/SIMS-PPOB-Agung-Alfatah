import React from 'react';
import { router, usePage } from '@inertiajs/react';

const Navbar = () => {
    const { url } = usePage();

    const handleLogoClick = () => {
        router.visit('/dashboard');
    };

    const navigation = [
        { name: 'Top Up', href: '/topup' },
        { name: 'Transaction', href: '/transaction' },
        { name: 'Akun', href: '/account' }
    ];

    const isActiveRoute = (href) => {
        return url === href;
    };

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo - Clickable */}
                    <button
                        onClick={handleLogoClick}
                        className="flex items-center hover:opacity-80 transition-opacity"
                    >
                        <img
                            src="/storage/assets/images/logo.png"
                            alt="Logo"
                            className="w-6 h-6 mr-2"
                        />
                        <span className="text-lg font-semibold text-gray-900">
                            SIMS PPOB
                        </span>
                    </button>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-8">
                        {navigation.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => router.visit(item.href)}
                                className={`text-sm font-medium transition-colors ${
                                    isActiveRoute(item.href)
                                        ? 'text-red-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
