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
        setIsEditing,
        loading,
        setLoading,
        selectedImage,
        setSelectedImage,
        imagePreview,
        setImagePreview,
        handleInputChange,
        handleEditToggle,
        handleLogout,
        getProfileImage
    };
};
