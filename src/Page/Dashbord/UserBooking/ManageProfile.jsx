import React, { useEffect, useState } from 'react';
import UseAuth from '../../../Hooks/UseAuth';
import { Link, useNavigate } from 'react-router';

const ManageProfile = () => {
  const {user}= UseAuth()
  const [username, setUsername] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  

  useEffect(() => {
    setUsername(localStorage.getItem("username") || "No Name");
    setImageUrl(localStorage.getItem("imageUrl") || "https://i.ibb.co/default.jpg");
    setEmail(localStorage.getItem("email") || "user@example.com");
  }, []);


    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
    <img
      src={user.photoURL}
      alt="Profile"
      className="w-40 h-40 rounded-full border-4 border-white mb-4"
    />
    <h2 className="text-xl font-bold mb-2">{user.displayName}</h2>
    <p className="mb-4">{user.email}</p>
    <div>
    <div className='pb-4 pt-4'>
    <button
      onClick={() => navigate("/dashboard/updateProfile")}
      className="bg-blue-400 px-4 py-2 rounded hover:bg-yellow-500 text-white"
    >
      Update Profile
    </button>
      </div> 
    <Link to='/dashboard/joinAsTourGuid'>
    <button className="bg-green-500 px-4 py-2 rounded hover:bg-red-600 text-white">
        join As Tour Guid
    </button>
    </Link>
    </div>
  </div>
    );
};

export default ManageProfile;