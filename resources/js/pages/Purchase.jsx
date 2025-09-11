import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ProfileSection from '../components/ProfileSection';
import Modal from '../components/Modal';
import { useBalance } from '../hooks/useBalance';
import { usePurchase } from '../hooks/usePurchase';
import { useModal } from '../hooks/useModal';
import { formatCurrency } from '../utils/currencyUtils';
import { handleApiError } from '../utils/errorUtils';

const Purchase = ({ token, profile, balance, service }) => {
    const {
        currentBalance,
        showBalance,
        toggleBalanceVisibility,
        updateBalance
    } = useBalance(balance?.balance ?? 0);

    const { isLoading, performPurchase, canPurchase } = usePurchase(token, service, currentBalance);
    const { modal, showModal, closeModal } = useModal();

    const handlePurchase = async () => {
        if (!canPurchase()) {
            showModal({
                type: 'error',
                title: 'Saldo tidak mencukupi',
                message: 'Saldo Anda tidak mencukupi untuk melakukan transaksi ini',
                confirmText: 'Top Up Saldo',
                onConfirm: () => {
                    closeModal();
                    window.location.href = '/topup';
                }
            });
            return;
        }

        showModal({
            type: 'warning',
            title: `Beli ${service?.service_name || 'Service'} senilai`,
            message: `Rp${formatCurrency(service?.service_tariff || 0)} ?`,
            showCancel: true,
            confirmText: 'Ya, lanjutkan Bayar',
            cancelText: 'Batalkan',
            onConfirm: async () => {
                closeModal();
                try {
                    const response = await performPurchase();

                    if (response && response.status === 0) {
                        const newBalance = currentBalance - (service?.service_tariff || 0);
                        updateBalance(newBalance);

                        showModal({
                            type: 'success',
                            title: `Pembayaran ${response.data?.service_name || service?.service_name} sebesar`,
                            message: `Rp${formatCurrency(response.data?.total_amount || service?.service_tariff)}\nberhasil!`,
                            confirmText: 'Kembali ke Beranda',
                            onConfirm: () => {
                                closeModal();
                                window.location.href = '/dashboard';
                            }
                        });
                    } else {
                        const errorMsg = response?.message || 'Transaksi gagal';
                        showModal({
                            type: 'error',
                            title: `Pembayaran ${service?.service_name} sebesar`,
                            message: `Rp${formatCurrency(service?.service_tariff || 0)}\ngagal\n${errorMsg}`,
                            confirmText: 'Kembali ke Beranda',
                            onConfirm: () => {
                                closeModal();
                                window.location.href = '/dashboard';
                            }
                        });
                    }
                } catch (error) {
                    const errorMessage = error.response?.data?.message || error.message || 'Terjadi kesalahan yang tidak terduga';
                    showModal({
                        type: 'error',
                        title: `Pembayaran ${service?.service_name} sebesar`,
                        message: `Rp${formatCurrency(service?.service_tariff || 0)}\n${errorMessage}`,
                        confirmText: 'Kembali ke Beranda',
                        onConfirm: () => {
                            closeModal();
                            window.location.href = '/dashboard';
                        }
                    });
                }
            }
        });
    };

    const balanceProps = {
        amount: currentBalance,
        isVisible: showBalance,
        toggleVisibility: toggleBalanceVisibility
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <ProfileSection profileData={profile} balance={balanceProps} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6 w-305">
                        <div>
                            <p className="text-gray-600 text-sm mb-2">PemBayaran</p>
                            <div className="flex items-center space-x-3">
                                {service?.service_icon && (
                                    <img
                                        src={service.service_icon}
                                        alt={service.service_name}
                                        className="w-8 h-8 object-contain"
                                    />
                                )}
                                <h2 className="text-lg font-medium text-gray-800">
                                    {service?.service_name || 'Service'}
                                </h2>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-gray-500 text-sm">💳</span>
                                </div>
                                <input
                                    type="text"
                                    value={formatCurrency(service?.service_tariff || 0)}
                                    readOnly
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md bg-gray-50 text-gray-700 cursor-not-allowed"
                                />
                            </div>

                            <button
                                onClick={handlePurchase}
                                disabled={isLoading}
                                className={`w-full py-3 rounded-md font-medium transition-colors ${
                                    !isLoading
                                        ? 'bg-red-500 hover:bg-red-600 text-white'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }`}
                            >
                                {isLoading ? 'Memproses...' : 'Bayar'}
                            </button>
                        </div>
                    </div>

                    <div className="hidden lg:block"></div>
                </div>
            </main>

            <Modal
                isOpen={modal.isOpen}
                onClose={closeModal}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                confirmText={modal.confirmText}
                cancelText={modal.cancelText}
                showCancel={modal.showCancel}
                onConfirm={modal.onConfirm}
            />
        </div>
    );
};

export default Purchase;
