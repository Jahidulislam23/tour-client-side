import React, { useState } from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import UseAuth from '../../../Hooks/UseAuth';

const TourGuideProfile = () => {
      const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatedName, setUpdatedName] = useState(user.displayName || '');
  const [previewImage, setPreviewImage] = useState(user.photoURL);
  const [imageFile, setImageFile] = useState(null);

  const imageHostKey = `${import.meta.env.VITE_images_upload_key}`;

  const handleUpdate = async () => {
    try {
      let uploadedImageUrl = previewImage;

      // Step 1: Upload image to imgbb if new file selected
      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${imageHostKey}`, {
          method: "POST",
          body: formData,
        });

        const imgData = await imgRes.json();
        uploadedImageUrl = imgData.data.url;
      }

      // Step 2: Send updated info to backend
      const updateData = {
        displayName: updatedName,
        photoURL: uploadedImageUrl,
      };

      const res = await axiosSecure.patch(`/users/${user.email}`, updateData);

      if (res.data.modifiedCount > 0) {
        Swal.fire("Success", "Profile updated successfully", "success");
        setIsModalOpen(false);
        user.displayName = updatedName;
        user.photoURL = uploadedImageUrl;
        setPreviewImage(uploadedImageUrl); // update UI image
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Profile update failed", "error");
    }
  };
    return (
            <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold mb-6 text-purple-700">
        Welcome back, {updatedName}!
      </h2>
      <img
        src={previewImage}
        alt="Profile"
        className="w-40 h-40 rounded-full border-4 border-white mb-4"
      />
      <h2 className="text-xl font-bold mb-2">{updatedName}</h2>
      <p className="mb-1">{user.email}</p>
      <p className="mb-4 capitalize">Role: {user.role || 'tour-guide'}</p>

      <div className="pb-4 pt-4">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-400 px-4 py-2 rounded hover:bg-yellow-500 text-white"
        >
          Update Profile
        </button>
      </div>
{/* 
      <Link to="/dashboard/joinAsTourGuid">
        <button className="bg-green-500 px-4 py-2 rounded hover:bg-red-600 text-white">
          Join As Tour Guide
        </button>
      </Link> */}

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white text-black rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Update Your Profile</h3>

            <div className="mb-4">
              <label className="block font-medium">Name</label>
              <input
                type="text"
                value={updatedName}
                onChange={(e) => setUpdatedName(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2 rounded mt-1"
              />
            </div>

            <div className="mb-4">
              <label className="block  font-medium">Upload New Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setImageFile(file);
                    setPreviewImage(URL.createObjectURL(file));
                  }
                }}
                className="w-full mt-1 border"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 rounded bg-blue-500 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    );
};

export default TourGuideProfile;