export const validateImage = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png'];
    const maxSize = 100 * 1024; // 100KB

    if (!allowedTypes.includes(file.type)) {
        return {
            valid: false,
            error: 'Format gambar tidak sesuai. Gunakan format JPEG atau PNG.'
        };
    }

    if (file.size > maxSize) {
        return {
            valid: false,
            error: `Ukuran file terlalu besar. Maksimal ${maxSize / 1024}KB. File Anda: ${(file.size / 1024).toFixed(2)}KB`
        };
    }

    return { valid: true };
};

export const createImagePreview = (file, onSuccess, onError) => {
    const reader = new FileReader();
    reader.onload = () => {
        onSuccess(reader.result);
    };
    reader.onerror = (error) => {
        console.error('Error reading file:', error);
        onError('Error membaca file. Silakan coba lagi.');
    };
    reader.readAsDataURL(file);
};
