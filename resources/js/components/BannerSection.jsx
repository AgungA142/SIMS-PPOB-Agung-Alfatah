import React from 'react';

const BannerSection = ({ banners = [] }) => {
    const defaultBanners = [
        { id: 1, title: 'Saldo Gratis!', description: 'Gabung SIMS PPOB gratis dapatkan bonus 10.000 saldo untuk transaksi awal', image: '/storage/assets/images/banner-1.png', color: 'bg-red-500' },
        { id: 2, title: 'Diskon listrik!', description: 'Bayar listrik lebih murah dengan cashback hingga 10%', image: '/storage/assets/images/banner-2.png', color: 'bg-pink-400' },
        { id: 3, title: 'Promo makan!', description: 'Dapatkan voucher makan gratis untuk setiap transaksi minimal 50rb', image: '/storage/assets/images/banner-3.png', color: 'bg-cyan-400' },
        { id: 4, title: 'Cashback 25%', description: 'Untuk semua pembayaran voucher game dapatkan cashback', image: '/storage/assets/images/banner-4.png', color: 'bg-gray-600' },
        { id: 5, title: 'Buy 1 Get 2!', description: 'Beli 1 voucher game dapatkan 2 voucher game gratis', image: '/storage/assets/images/banner-5.png', color: 'bg-amber-600' },
    ];

    const bannersToShow = banners.length > 0 ? banners : defaultBanners;

    return (
        <div className="bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-lg font-medium text-gray-900 mb-6">
                    Temukan promo menarik
                </h3>

                <div className="flex space-x-4 overflow-x-auto pb-4">
                    {bannersToShow.map((banner, index) => (
                        <div
                            key={`banner-${banner.id || banner.banner_name || index}-${index}`}
                            className={`${banner.color || 'bg-red-500'} rounded-xl p-6 text-white min-w-[300px] flex-shrink-0 relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow`}
                        >
                            {/* Background image */}
                            {banner.banner_image && (
                                <div className="absolute inset-0">
                                    <img
                                        src={banner.banner_image || banner.image}
                                        alt={banner.banner_name || banner.title}
                                        className="w-full h-full object-cover opacity-20"
                                    />
                                </div>
                            )}

                            {/* Content */}
                            <div className="relative z-10">
                                <h4 className="font-bold text-lg mb-2">
                                    {banner.banner_name || banner.title}
                                </h4>
                                <p className="text-sm opacity-90 mb-4">
                                    {banner.description}
                                </p>
                                <button className="text-white text-sm font-medium hover:underline">
                                    Lihat Info ➜
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BannerSection;
