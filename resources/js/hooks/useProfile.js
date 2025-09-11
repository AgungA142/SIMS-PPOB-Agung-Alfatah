import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';

export const useProfile = (initialProfileData) => {
    const [profileData, setProfileData] = useState(initialProfileData || {});
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('api_token');
        if (!token) {
            router.visit('/login');
            return;
        }

        if (profileData) {
            setFormData({
                first_name: profileData.first_name || '',
                last_name: profileData.last_name || '',
                email: profileData.email || ''
            });
        }
    }, [profileData]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            console.log('File selected:', {
                name: file.name,
                size: file.size,
                type: file.type,
                sizeInKB: (file.size / 1024).toFixed(2) + ' KB'
            });

            const allowedTypes = ['image/jpeg', 'image/png'];
            if (!allowedTypes.includes(file.type)) {
                alert('Format gambar tidak sesuai. Gunakan format JPEG atau PNG.');
                e.target.value = '';
                return;
            }

            const maxSize = 100 * 1024;
            if (file.size > maxSize) {
                alert(`Ukuran file terlalu besar. Maksimal ${maxSize / 1024}KB. File Anda: ${(file.size / 1024).toFixed(2)}KB`);
                e.target.value = '';
                return;
            }

            console.log('File validation passed, setting image...');

            setSelectedImage(file);
            const reader = new FileReader();
            reader.onload = () => {
                setImagePreview(reader.result);
                console.log('Image preview set successfully');
            };
            reader.onerror = (error) => {
                console.error('Error reading file:', error);
                alert('Error membaca file. Silakan coba lagi.');
            };
            reader.readAsDataURL(file);
        }
    };

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
        if (!isEditing) {
            setFormData({
                first_name: profileData.first_name || '',
                last_name: profileData.last_name || '',
                email: profileData.email || ''
            });
            setSelectedImage(null);
            setImagePreview(null);
        } else {
            setFormData({
                first_name: profileData.first_name || '',
                last_name: profileData.last_name || '',
                email: profileData.email || ''
            });
            setSelectedImage(null);
            setImagePreview(null);

            const fileInput = document.getElementById('profile-image');
            if (fileInput) {
                fileInput.value = '';
            }
        }
    };

    const handleLogout = async () => {
        try {
            localStorage.removeItem('api_token');
            const response = await axios.post('/logout');
            router.visit('/login');
        } catch (error) {
            console.error('Logout error:', error);
            router.visit('/login');
        }
    };

    const getProfileImage = () => {
        if (imagePreview) return imagePreview;

        if (profileData?.profile_image &&
            profileData.profile_image !== 'null' &&
            profileData.profile_image !== null &&
            profileData.profile_image.trim() !== '' &&
            profileData.profile_image !== 'undefined') {
            return profileData.profile_image;
        }

        return '/storage/assets/images/ProfilePhoto.png';
    };

    return {
        profileData,
        setProfileData,
        formData,
        setFormData,
        isEditing,
        setIsEditing,  // Pastikan ini di-return
        loading,
        setLoading,
        selectedImage,
        setSelectedImage,
        imagePreview,
        setImagePreview,
        handleInputChange,
        handleImageChange,
        handleEditToggle,
        handleLogout,
        getProfileImage
    };
};
