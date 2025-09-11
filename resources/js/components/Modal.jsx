import React from 'react';

const Modal = ({
    isOpen,
    onClose,
    type = 'info', // 'success', 'error', 'warning', 'info'
    title,
    message,
    confirmText = 'OK',
    cancelText = 'Batalkan',
    showCancel = false,
    onConfirm = null
}) => {
    if (!isOpen) return null;

    const getIconAndColors = () => {
        switch (type) {
            case 'success':
                return {
                    iconBg: 'bg-green-500',
                    buttonColor: 'bg-white',
                    textColor: 'text-red-400 hover:text-red-500',
                    icon: (
                        <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                    )
                };
            case 'error':
                return {
                    iconBg: 'bg-red-500',
                    buttonColor: 'bg-white',
                    textColor: 'text-red-400 hover:text-red-500',
                    icon: (
                        <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    )
                };
            case 'warning':
                return {
                    buttonColor: 'bg-white',
                    textColor: 'text-red-400 hover:text-red-500',
                    icon: (
                        <div>
                            <img src="/storage/assets/images/Logo.png" alt="Logo" className="h-auto w-auto" />
                        </div>
                    )
                };
            default: // info
                return {
                    iconBg: 'bg-red-500',
                    buttonColor: 'bg-white',
                    textColor: 'text-red-400 hover:text-red-500',
                    icon: (
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                            <img src="/storage/assets/images/Logo.png" alt="Logo" className="h-6 w-6" />
                        </div>
                    )
                };
        }
    };

    const { iconBg, buttonColor, textColor, icon } = getIconAndColors();

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        } else {
            onClose();
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            if (!showCancel) { // Hanya close jika bukan modal konfirmasi
                onClose();
            }
        }
    };

    return (
        <div
            className="fixed inset-0 bg-transparent bg-opacity-10 flex items-center justify-center z-50"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-2xl border border-gray-300">
                <div className="text-center">
                    {/* Icon */}
                    <div className="mx-auto flex items-center justify-center mb-6">
                        <div className={`${iconBg} h-16 w-16 rounded-full flex items-center justify-center`}>
                            {icon}
                        </div>
                    </div>

                    {/* Title */}
                    {title && (
                        <div className="mb-2">
                            <p className="text-gray-700 text-base font-normal leading-relaxed">
                                {title}
                            </p>
                        </div>
                    )}

                    {/* Message */}
                    <div className="mb-8">
                        <p className="text-gray-900 text-md whitespace-pre-line">
                            {message}
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="space-y-3">
                        <button
                            onClick={handleConfirm}
                            className={`w-full px-6 py-3 rounded-md font-medium text-sm transition duration-300 ${buttonColor} ${textColor}`}
                        >
                            {confirmText}
                        </button>

                        {showCancel && (
                            <button
                                onClick={onClose}
                                className="w-full px-6 py-3 rounded-md font-medium text-sm text-gray-500 hover:text-gray-700 transition duration-300"
                            >
                                {cancelText}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
