import React from 'react';

const Modal = ({
    isOpen,
    onClose,
    type = 'info', // 'success', 'error', 'warning', 'info'
    title,
    message,
    confirmText = 'OK',
    cancelText = 'Batal',
    showCancel = false,
    onConfirm = null
}) => {
    if (!isOpen) return null;

    const getIconAndColors = () => {
        switch (type) {
            case 'success':
                return {
                    bgColor: 'bg-green-100',
                    textColor: 'text-green-600',
                    buttonColor: 'bg-green-500 hover:bg-green-600',
                    titleColor: 'text-green-800',
                    icon: (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    )
                };
            case 'error':
                return {
                    bgColor: 'bg-red-100',
                    textColor: 'text-red-600',
                    buttonColor: 'bg-red-500 hover:bg-red-600',
                    titleColor: 'text-red-800',
                    icon: (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    )
                };
            case 'warning':
                return {
                    bgColor: 'bg-yellow-100',
                    textColor: 'text-yellow-600',
                    buttonColor: 'bg-yellow-500 hover:bg-yellow-600',
                    titleColor: 'text-yellow-800',
                    icon: (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                        </svg>
                    )
                };
            default: // info
                return {
                    bgColor: 'bg-blue-100',
                    textColor: 'text-blue-600',
                    buttonColor: 'bg-blue-500 hover:bg-blue-600',
                    titleColor: 'text-blue-800',
                    icon: (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    )
                };
        }
    };

    const { bgColor, textColor, buttonColor, titleColor, icon } = getIconAndColors();

    const handleConfirm = () => {
        if (onConfirm) {
            onConfirm();
        } else {
            onClose();
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 transform transition-all duration-300 scale-100 animate-in fade-in-0 zoom-in-95">
                <div className="text-center">
                    {/* Icon */}
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full mb-4">
                        <div className={`${bgColor} h-12 w-12 rounded-full flex items-center justify-center`}>
                            <div className={textColor}>
                                {icon}
                            </div>
                        </div>
                    </div>

                    {/* Title */}
                    {title && (
                        <h3 className={`text-lg font-medium mb-2 ${titleColor}`}>
                            {title}
                        </h3>
                    )}

                    {/* Message */}
                    <p className="text-sm text-gray-600 mb-6">
                        {message}
                    </p>

                    {/* Buttons */}
                    <div className={`flex gap-3 ${showCancel ? 'justify-center' : 'justify-center'}`}>
                        {showCancel && (
                            <button
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 rounded font-medium text-sm text-gray-700 hover:bg-gray-50 transition duration-300"
                            >
                                {cancelText}
                            </button>
                        )}

                        <button
                            onClick={handleConfirm}
                            className={`px-4 py-2 rounded font-medium text-sm text-white transition duration-300 ${
                                showCancel ? 'flex-1' : 'w-full'
                            } ${buttonColor}`}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
