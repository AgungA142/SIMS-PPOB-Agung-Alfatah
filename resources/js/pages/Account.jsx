import React from 'react';
import Navbar from '../components/Navbar';
import FormField from '../components/forms/FormField';
import { useProfile } from '../hooks/useProfile';
import { useSaveProfile } from '../hooks/useSaveProfile';

const Account = ({ profileData: initialProfileData }) => {
    const {
        profileData,
        setProfileData,
        formData,
        isEditing,
        setIsEditing,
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
    } = useProfile(initialProfileData);

    const { handleSave, handleImageOnly } = useSaveProfile(
        setLoading,
        setProfileData,
        setIsEditing,
        setSelectedImage,
        setImagePreview
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-3xl mx-auto py-12 px-4">
                {/* Profile Image */}
                <div className="text-center mb-8">
                    <div className="relative inline-block">
                        <img
                            src={getProfileImage()}
                            alt="Profile"
                            className="w-24 h-24 rounded-full object-cover mx-auto"
                            onError={(e) => {
                                e.target.src = '/storage/assets/images/ProfilePhoto.png';
                            }}
                        />
                        {isEditing && (
                            <label htmlFor="profile-image" className="absolute bottom-0 right-0 bg-gray-600 text-white rounded-full p-1 cursor-pointer hover:bg-gray-700">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                            </label>
                        )}
                        <input
                            id="profile-image"
                            type="file"
                            accept="image/jpeg,image/png,image/jpg"
                            onChange={handleImageChange}
                            className="hidden"
                            disabled={!isEditing}
                        />
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-900 mt-4">
                        {(profileData?.first_name && profileData?.first_name !== 'null')
                            ? `${profileData.first_name} ${profileData?.last_name || ''}`.trim()
                            : 'User'
                        }
                    </h2>
                </div>

                {/* Form */}
                <div className="space-y-6">
                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <FormField
                            type="email"
                            placeholder="Email"
                            icon={
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                            }
                            name="email"
                            value={formData.email || ''}
                            onChange={handleInputChange}
                            disabled={true}
                            className="bg-gray-100 text-gray-500 cursor-not-allowed py-3"
                        />
                    </div>

                    {/* First Name Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nama Depan
                        </label>
                        <FormField
                            type="text"
                            placeholder="Nama Depan"
                            icon={
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            }
                            name="first_name"
                            value={formData.first_name || ''}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            className={`${isEditing ? 'bg-white' : 'bg-gray-100'} py-3`}
                            required
                        />
                    </div>

                    {/* Last Name Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nama Belakang
                        </label>
                        <FormField
                            type="text"
                            placeholder="Nama Belakang"
                            icon={
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            }
                            name="last_name"
                            value={formData.last_name || ''}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            className={`${isEditing ? 'bg-white' : 'bg-gray-100'} py-3`}
                            required
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        {isEditing ? (
                            <>
                                <button
                                    onClick={() => handleSave(formData, selectedImage)}
                                    disabled={loading}
                                    className="w-full bg-red-500 text-white py-3 px-4 rounded-md hover:bg-red-600 disabled:opacity-50 font-medium"
                                >
                                    {loading ? 'Menyimpan...' : 'Simpan'}
                                </button>
                                <button
                                    onClick={handleEditToggle}
                                    disabled={loading}
                                    className="w-full bg-gray-500 text-white py-3 px-4 rounded-md hover:bg-gray-600 disabled:opacity-50 font-medium"
                                >
                                    Batal
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleEditToggle}
                                    className="w-full bg-red-500 text-white py-3 px-4 rounded-md hover:bg-red-600 font-medium"
                                >
                                    Edit Profil
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full border border-red-500 text-red-500 py-3 px-4 rounded-md hover:bg-red-50 font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;
