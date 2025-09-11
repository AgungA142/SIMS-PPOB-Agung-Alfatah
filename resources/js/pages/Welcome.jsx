import React from 'react';
import { Link } from '@inertiajs/react';

const Welcome = ({
    canLogin,
    canRegister,
    laravelVersion,
    phpVersion
}) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="text-center">
                    {/* Logo/Brand */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-bold text-white mb-4">
                            SIMS PPOB - AGUNG ALFATAH
                        </h1>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-4">
                        {canLogin && (
                            <div className="space-x-4">
                                <Link
                                    href="/login"
                                    className="inline-block bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors shadow-lg"
                                >
                                    Masuk
                                </Link>
                                {canRegister && (
                                    <Link
                                        href="/register"
                                        className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
                                    >
                                        Daftar
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer Info */}
                    <div className="mt-16 pt-8 border-t border-white/20">
                        <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-6 text-red-100 text-sm">
                            <div>Laravel v{laravelVersion}</div>
                            <div className="hidden md:block">•</div>
                            <div>PHP v{phpVersion}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
