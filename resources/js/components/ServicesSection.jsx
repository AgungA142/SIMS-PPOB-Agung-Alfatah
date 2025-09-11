import React from 'react';

const ServicesSection = ({ services = [] }) => {
    const defaultServices = [
        { id: 'pbb', name: 'PBB', icon: '/storage/assets/images/pbb.png' },
        { id: 'listrik', name: 'Listrik', icon: '/storage/assets/images/listrik.png' },
        { id: 'pulsa', name: 'Pulsa', icon: '/storage/assets/images/pulsa.png' },
        { id: 'pdam', name: 'PDAM', icon: '/storage/assets/images/pdam.png' },
        { id: 'pgn', name: 'PGN', icon: '/storage/assets/images/pgn.png' },
        { id: 'tv', name: 'TV Langganan', icon: '/storage/assets/images/tv-langganan.png' },
        { id: 'musik', name: 'Musik', icon: '/storage/assets/images/musik.png' },
        { id: 'voucher-game', name: 'Voucher Game', icon: '/storage/assets/images/voucher-game.png' },
        { id: 'voucher-makanan', name: 'Voucher Makanan', icon: '/storage/assets/images/voucher-makanan.png' },
        { id: 'kurban', name: 'Kurban', icon: '/storage/assets/images/kurban.png' },
        { id: 'zakat', name: 'Zakat', icon: '/storage/assets/images/zakat.png' },
        { id: 'paket-data', name: 'Paket Data', icon: '/storage/assets/images/paket-data.png' },
    ];

    const servicesToShow = services.length > 0 ? services : defaultServices;

    const handleServiceClick = (service) => {
        const serviceCode = service.service_code || service.id;
        const serviceName = service.service_name || service.name;

        console.log(`Service clicked: ${serviceName}`);

        // Navigate to purchase page with service code
        if (serviceCode) {
            window.location.href = `/purchase/${serviceCode}`;
        }
    };

    return (
        <div className="bg-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-6 lg:grid-cols-12 gap-6">
                    {servicesToShow.map((service, index) => (
                        <div
                            key={`service-${service.service_code || service.id || index}-${index}`}
                            className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => handleServiceClick(service)}
                        >
                            <div className="w-16 h-16 mb-2">
                                <img
                                    src={service.service_icon || service.icon}
                                    alt={service.service_name || service.name}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <span className="text-xs text-center text-gray-700 leading-tight">
                                {service.service_name || service.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServicesSection;
