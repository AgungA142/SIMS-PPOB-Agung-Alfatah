import Navbar from '../components/Navbar';
import ProfileSection from '../components/ProfileSection';
import Modal from '../components/Modal';
import { useTopup } from '../hooks/useTopup';
import { useBalance } from '../hooks/useBalance';
import { useModal } from '../hooks/useModal';
import { formatCurrency } from '../utils/currencyUtils';

const Topup = ({
    token,
    profile,
    balance
}) => {
    const {
        amount,
        selectedAmount,
        errors,
        isLoading,
        predefinedAmounts,
        isValidAmount,
        handleAmountSelect,
        handleInputChange,
        performTopup,
        resetForm,
        validateAmount
    } = useTopup(token);

    const {
        currentBalance,
        showBalance,
        toggleBalanceVisibility,
        updateBalance
    } = useBalance(balance?.balance ?? 0);

    const { modal, showModal, closeModal } = useModal();

    const showConfirmationModal = () => {
        showModal({
            type: 'warning',
            title: `Anda yakin untuk Top Up sebesar`,
            message: `Rp${formatCurrency(amount)} ?`,
            showCancel: true,
            confirmText: 'Ya, lanjutkan Top Up',
            cancelText: 'Batalkan',
            onConfirm: handleTopup
        });
    };

    const handleTopup = async () => {
        closeModal();
        try {
            const response = await performTopup();

            if (response && response.status === 0) {
                // Update balance
                const newBalance = response.data?.balance || (currentBalance + parseInt(amount));
                updateBalance(newBalance);

                showModal({
                    type: 'success',
                    title: 'Top Up sebesar',
                    message: `Rp${formatCurrency(amount)}\nberhasil!`,
                    confirmText: 'Kembali ke Beranda',
                    onConfirm: () => {
                        closeModal();
                        window.location.href = '/dashboard';
                    }
                });

                resetForm();
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message || 'Terjadi kesalahan';
            showModal({
                type: 'error',
                title: 'Top Up sebesar',
                message: `Rp${formatCurrency(amount)}\ngagal\n${errorMessage}`,
                confirmText: 'Kembali ke Beranda',
                onConfirm: () => {
                    closeModal();
                    window.location.href = '/dashboard';
                }
            });
        }
    };

    const handleSubmit = () => {
        if (validateAmount(amount) && isValidAmount) {
            showConfirmationModal();
        }
    };

    // Format balance data sesuai dengan yang diharapkan ProfileSection
    const balanceProps = {
        amount: currentBalance,
        isVisible: showBalance,
        toggleVisibility: toggleBalanceVisibility
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <ProfileSection
                profileData={profile}
                balance={balanceProps}
            />

            <main className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column - Top Up Form */}
                    <div className="space-y-8">
                        <div>
                            <p className="text-gray-600 text-sm mb-2">Silahkan masukan</p>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Nominal Top Up</h2>

                            <div className="space-y-4">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="text-gray-500 text-sm">💳</span>
                                    </div>
                                    <input
                                        type="number"
                                        name='top_up_amount'
                                        value={amount}
                                        onChange={(e) => handleInputChange(e.target.value)}
                                        placeholder="masukan nominal Top Up"
                                        className={`w-full pl-10 pr-4 py-3 border rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none ${
                                            errors.amount ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        min="10000"
                                        max="1000000"
                                        disabled={isLoading}
                                    />
                                </div>

                                {/* Error Message */}
                                {errors.amount && (
                                    <div className="text-red-500 text-sm mt-1">
                                        {errors.amount}
                                    </div>
                                )}

                                <button
                                    onClick={handleSubmit}
                                    disabled={!isValidAmount || isLoading}
                                    className={`w-full py-3 rounded-md font-medium transition-colors ${
                                        isValidAmount && !isLoading
                                            ? 'bg-red-500 hover:bg-red-600 text-white'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}
                                >
                                    {isLoading ? 'Memproses...' : 'Top Up'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Quick Amount Selection */}
                    <div className="space-y-6 mt-0 lg:mt-22">
                        <div className="grid grid-cols-3 gap-3">
                            {predefinedAmounts.map((item, index) => (
                                <button
                                    key={`amount-${item.value}`}
                                    onClick={() => handleAmountSelect(item.value)}
                                    disabled={isLoading}
                                    className={`py-3 px-4 rounded-md border text-sm font-medium transition-colors ${
                                        selectedAmount === item.value
                                            ? 'border-red-500 bg-red-50 text-red-600'
                                            : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal Component */}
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

export default Topup;
