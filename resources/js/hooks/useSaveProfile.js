import { router } from '@inertiajs/react';
import axios from 'axios';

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

            let requestData;
            let headers = {
                'X-Requested-With': 'XMLHttpRequest',
                'Accept': 'application/json'
            };

            if (selectedImage) {
                requestData = new FormData();
                requestData.append('_method', 'PUT');
                requestData.append('first_name', formData.first_name.trim());
                requestData.append('last_name', formData.last_name.trim());
                requestData.append('file', selectedImage);

                const response = await axios.post('/profile/update', requestData, {
                    headers: headers
                });

                if (response.data.success) {
                    if (response.data.data) {
                        setProfileData(response.data.data);
                    }

                    setIsEditing(false);
                    setSelectedImage(null);
                    setImagePreview(null);

                    const fileInput = document.getElementById('profile-image');
                    if (fileInput) {
                        fileInput.value = '';
                    }

                    alert(response.data.message || 'Profile berhasil diperbarui');
                    router.reload({ only: ['profileData'] });
                } else {
                    alert(response.data.message || 'Gagal memperbarui profile');
                }

            } else {
                requestData = {
                    first_name: formData.first_name.trim(),
                    last_name: formData.last_name.trim()
                };
                headers['Content-Type'] = 'application/json';

                const response = await axios.put('/profile/update', requestData, {
                    headers: headers
                });

                if (response.data.success) {
                    if (response.data.data) {
                        setProfileData(response.data.data);
                    }

                    setIsEditing(false);
                    alert(response.data.message || 'Profile berhasil diperbarui');
                    router.reload({ only: ['profileData'] });
                } else {
                    alert(response.data.message || 'Gagal memperbarui profile');
                }
            }

        } catch (error) {
            console.error('Error updating profile:', error);

            if (error.response) {
                const { status, data } = error.response;

                if (status === 401) {
                    alert(data.message || 'Sesi telah berakhir. Silakan login kembali.');
                    localStorage.removeItem('api_token');
                    router.visit('/login');
                } else if (status === 422) {
                    if (data.errors) {
                        const errorMessages = Object.entries(data.errors)
                            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
                            .join('\n');
                        alert('Data tidak valid:\n' + errorMessages);
                    } else {
                        alert(data.message || 'Data tidak valid');
                    }
                } else {
                    alert(data.message || 'Gagal memperbarui profile');
                }
            } else if (error.request) {
                alert('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
            } else {
                alert('Terjadi kesalahan. Silakan coba lagi.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleImageOnly = async (selectedImage, setSelectedImage, setImagePreview, setProfileData) => {
        if (!selectedImage) {
            alert('Pilih gambar terlebih dahulu');
            return;
        }

        try {
            setLoading(true);

            const formDataToSend = new FormData();
            formDataToSend.append('_method', 'PUT');
            formDataToSend.append('file', selectedImage);

            const response = await axios.post('/profile/image', formDataToSend, {
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json'
                }
            });

            if (response.data.success) {
                if (response.data.data) {
                    setProfileData(response.data.data);
                }

                setSelectedImage(null);
                setImagePreview(null);

                const fileInput = document.getElementById('profile-image');
                if (fileInput) {
                    fileInput.value = '';
                }

                alert(response.data.message || 'Foto profile berhasil diperbarui');
                router.reload({ only: ['profileData'] });
            } else {
                alert(response.data.message || 'Gagal memperbarui foto profile');
            }
        } catch (error) {
            console.error('Error updating image:', error);

            if (error.response) {
                const { status, data } = error.response;

                if (status === 401) {
                    alert(data.message || 'Sesi telah berakhir. Silakan login kembali.');
                    localStorage.removeItem('api_token');
                    router.visit('/login');
                } else if (status === 422) {
                    if (data.errors) {
                        const errorMessages = Object.entries(data.errors)
                            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
                            .join('\n');
                        alert('Data tidak valid:\n' + errorMessages);
                    } else {
                        alert(data.message || 'File tidak valid');
                    }
                } else {
                    alert(data.message || 'Gagal memperbarui foto profile');
                }
            } else {
                alert('Terjadi kesalahan. Silakan coba lagi.');
            }
        } finally {
            setLoading(false);
        }
    };

    return { handleSave, handleImageOnly };
};
