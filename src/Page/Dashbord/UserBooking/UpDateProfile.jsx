// import React, { useEffect, useState } from 'react';
// import { updateProfile } from 'firebase/auth';
// import Swal from 'sweetalert2';
// import UseAuth from '../../../Hooks/UseAuth';
// import { auth } from '../../../Components/Firebase/Firebase.init';
// import { useNavigate } from 'react-router';

// const UpDateProfile = () => {
//   const { setUser, user } = UseAuth();
//   const [displayName, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [photoFile, setPhotoFile] = useState(null);
//   const navigate = useNavigate();

//   // Load from localStorage if available
//   useEffect(() => {
//     setUsername(user?.displayName || "");
//     setEmail(user?.email || "");
//   }, [user]);

//   const handleUpdate = async () => {
//     let photoURL = user.photoURL;

//     // Step 1: Upload image to imgbb
//     if (photoFile) {
//       const formData = new FormData();
//       formData.append("image", photoFile);
//       try {
//         const imgbbRes = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_images_upload_key}`, {
//           method: "POST",
//           body: formData,
//         });
//         const result = await imgbbRes.json();
//         if (result.success) {
//           photoURL = result.data.url;
//         } else {
//           throw new Error("Image upload failed");
//         }
//       } catch (error) {
//         console.error("Image upload error:", error);
//         Swal.fire("Error", "Failed to upload image", "error");
//         return;
//       }
//     }

//     // Step 2: Update profile in Firebase
//     try {
//       await updateProfile(auth.currentUser, {
//         displayName,
//         photoURL,
//       });
//       setUser({ ...user, displayName, photoURL });
//       Swal.fire({
//         icon: "success",
//         title: "Profile updated successfully",
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//       });
//       navigate("/dashboard/Manage-profile");
//     } catch (err) {
//       console.error(err);
//       Swal.fire("Error", "Failed to update profile", "error");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-800 text-white flex flex-col items-center justify-center">
//       <h2 className="text-2xl font-bold mb-4">Update Your Information</h2>
//       <img
//       src={user.photoURL}
//       alt="Profile"
//       className="w-40 h-40 rounded-full border-4 border-white mb-4"
//     />
//       <input
//         type="text"
//         value={displayName}
//         onChange={(e) => setUsername(e.target.value)}
//         placeholder="Enter Name"
//         className="mb-4 p-2 rounded bg-gray-700 w-64"
//       />

//       <input
//         type="email"
//         value={email}
//         readOnly
//         className="mb-4 p-2 rounded bg-gray-700 w-64 opacity-60"
//       />

//       <input
//         type="file"
//         accept="image/*"
//         onChange={(e) => setPhotoFile(e.target.files[0])}
//         className="mb-4 p-2 rounded bg-gray-700 w-64"
//       />

//       <button
//         onClick={handleUpdate}
//         className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
//       >
//         Update Information
//       </button>
//     </div>
//   );
// };

// export default UpDateProfile;
