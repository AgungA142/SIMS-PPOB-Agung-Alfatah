import { useState } from 'react';

export const useModal = () => {
    const [modal, setModal] = useState({
        isOpen: false,
        type: 'info',
        title: '',
        message: '',
        confirmText: 'OK',
        cancelText: 'Batal',
        showCancel: false,
        onConfirm: null,
        onCancel: null
    });

    const showModal = ({
        type = 'info',
        title,
        message,
        confirmText = 'OK',
        cancelText = 'Batal',
        showCancel = false,
        onConfirm,
        onCancel
    }) => {
        setModal({
            isOpen: true,
            type,
            title,
            message,
            confirmText,
            cancelText,
            showCancel,
            onConfirm,
            onCancel
        });
    };

    const showSuccessModal = (message, onConfirm) => {
        showModal({
            type: 'success',
            title: 'Berhasil!',
            message,
            confirmText: 'OK',
            onConfirm
        });
    };

    const showErrorModal = (message, onConfirm) => {
        showModal({
            type: 'error',
            title: 'Terjadi Kesalahan',
            message,
            confirmText: 'Tutup',
            onConfirm
        });
    };

    const showConfirmModal = (message, onConfirm, onCancel) => {
        showModal({
            type: 'confirm',
            title: 'Konfirmasi',
            message,
            confirmText: 'Ya',
            cancelText: 'Tidak',
            showCancel: true,
            onConfirm,
            onCancel
        });
    };

    const closeModal = () => {
        setModal(prev => ({ ...prev, isOpen: false }));
    };

    return {
        modal,
        showModal,
        showSuccessModal,
        showErrorModal,
        showConfirmModal,
        closeModal
    };
};
