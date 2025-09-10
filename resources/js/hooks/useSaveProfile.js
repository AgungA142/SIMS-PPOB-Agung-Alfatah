import { router } from '@inertiajs/react';
import { updateProfileWithImage, updateProfileTextOnly, handleApiError } from '../services/profileService';

export const useSaveProfile = (
    setLoading,
    setProfileData,
    setIsEditing,
    setSelectedImage,
    setImagePreview
) => {
    const handleSave = async (formData, selectedImage) => {
        try {
            setLoading(true);

            if (!formData.first_name || !formData.first_name.trim()) {
                alert('Nama depan harus diisi');
                return;
            }

            if (!formData.last_name || !formData.last_name.trim()) {
                alert('Nama belakang harus diisi');
                return;
            }

            let responseData;

            if (selectedImage) {
                responseData = await updateProfileWithImage(formData, selectedImage);
            } else {
                responseData = await updateProfileTextOnly(formData);
            }

            if (responseData.success) {
                if (responseData.data) {
                    setProfileData(responseData.data);
                }

                setIsEditing(false);
                setSelectedImage(null);
                setImagePreview(null);

                const fileInput = document.getElementById('profile-image');
                if (fileInput) {
                    fileInput.value = '';
                }

                alert(responseData.message || 'Profile berhasil diperbarui');
                router.reload({ only: ['profileData'] });
            } else {
                alert(responseData.message || 'Gagal memperbarui profile');
            }

        } catch (error) {
            console.error('Error updating profile:', error);
            handleApiError(error);
        } finally {
            setLoading(false);
        }
    };

    return { handleSave };
};
