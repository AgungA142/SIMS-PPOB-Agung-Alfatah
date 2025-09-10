import { validateImage, createImagePreview } from '../utils/imageUtils';

export const useImageHandler = (setSelectedImage, setImagePreview) => {
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        console.log('File selected:', {
            name: file.name,
            size: file.size,
            type: file.type,
            sizeInKB: (file.size / 1024).toFixed(2) + ' KB'
        });

        const validation = validateImage(file);
        if (!validation.valid) {
            alert(validation.error);
            e.target.value = '';
            return;
        }

        console.log('File validation passed, setting image...');

        setSelectedImage(file);
        createImagePreview(
            file,
            (result) => {
                setImagePreview(result);
                console.log('Image preview set successfully');
            },
            (error) => {
                alert(error);
            }
        );
    };

    return { handleImageChange };
};
