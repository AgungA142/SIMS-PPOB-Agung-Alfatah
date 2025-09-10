import React from 'react';

const ProfileSection = ({ profileData, balance }) => {
    return (
        <div className="bg-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Profile Info */}
                    <div className="flex flex-col items-start">
                        <img
                            src={
                                profileData?.profile_image &&
                                profileData.profile_image !== 'null' &&
                                profileData.profile_image.trim() !== ''
                                    ? profileData.profile_image
                                    : '/storage/assets/images/ProfilePhoto.png'
                            }
                            alt="Profile"
                            className="w-16 h-16 rounded-full object-cover mb-3"
                            onError={(e) => {
                                e.target.src = '/storage/assets/images/ProfilePhoto.png';
                            }}
                        />
                        <div>
                            <p className="text-gray-600 text-sm">Selamat datang,</p>
                            <h2 className="text-2xl font-semibold text-gray-900">
                                {profileData?.first_name && profileData.first_name !== 'null'
                                    ? `${profileData.first_name} ${profileData?.last_name || ''}`.trim()
                                    : 'User'
                                }
                            </h2>
                        </div>
                    </div>

                    {/* Balance Card */}
                    <div className="bg-red-500 rounded-2xl p-6 text-white min-w-[700px] relative overflow-hidden">
                        {/* Background pattern */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mb-12"></div>

                        <div className="relative z-10">
                            <p className="text-white text-sm mb-2">Saldo anda</p>
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl font-bold">Rp</span>
                                <span className="text-2xl font-bold">
                                    {balance?.isVisible ?
                                        new Intl.NumberFormat('id-ID').format(balance?.amount || 0) :
                                        '• • • • • • •'
                                    }
                                </span>
                            </div>
                            <button
                                onClick={() => balance?.toggleVisibility()}
                                className="text-white text-sm mt-2 hover:underline flex items-center"
                            >
                                {balance?.isVisible ? 'Sembunyikan' : 'Lihat'} Saldo
                                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M3 10a7 7 0 1114 0 7 7 0 01-14 0zm7-3a3 3 0 00-3 3h2a1 1 0 011-1 1 1 0 011 1h2a3 3 0 00-3-3z" clipRule="evenodd"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileSection;
