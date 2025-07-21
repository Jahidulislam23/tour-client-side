import { toast } from 'react-hot-toast';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import UseAuth from '../../../Hooks/UseAuth';

const AdminDashboard = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  // Fetch Admin Stats
  const { data: stats = {} } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const res = await axiosSecure.get('/admin-stats');
      return res.data;
    }
  });

  // Fetch Admin Info
  const { data: adminInfo = {}, refetch: refetchAdminInfo } = useQuery({
    queryKey: ['admin-info', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/admin/${user.email}`);
      reset(res.data);
      return res.data;
    }
  });

  // Handle Profile Update with image upload
  const onSubmit = async (data) => {
    try {
      let photoUrl = adminInfo.photo;

      if (data.photoFile?.[0]) {
        const formData = new FormData();
        formData.append('image', data.photoFile[0]);

        const uploadRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_images_upload_key}`,
          {
            method: 'POST',
            body: formData,
          }
        );
        const uploadData = await uploadRes.json();
        photoUrl = uploadData.data.display_url;
      }

      await axiosSecure.put(`/admin/${user.email}`, {
        name: data.name,
        phone: data.phone,
        photo: photoUrl,
      });

      toast.success('Profile updated successfully');
      setIsModalOpen(false);
      refetchAdminInfo();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
      {/* Welcome */}
      <h2 className="text-3xl font-bold mb-6 text-purple-700">
        Welcome back, {adminInfo.name}!
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: "Total Payment", value: stats.totalPayment || 0, color: "bg-blue-100" },
          { title: "Tour Guides", value: stats.totalGuides || 0, color: "bg-green-100" },
          { title: "Packages", value: stats.totalPackages || 0, color: "bg-pink-100" },
          { title: "Clients", value: stats.totalClients || 0, color: "bg-yellow-100" },
          { title: "Stories", value: stats.totalStories || 0, color: "bg-purple-100" }
        ].map((item, i) => (
          <div key={i} className={`${item.color} p-6 rounded-xl shadow hover:shadow-lg transition`}>
            <h3 className="font-semibold text-gray-700">{item.title}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Admin Info */}
      <div className="bg-white p-6 rounded-xl shadow flex items-center gap-6 mb-8 hover:shadow-lg transition">
        <img src={adminInfo.photo} alt="Admin" className="w-24 h-24 rounded-full object-cover border-4 border-purple-300" />
        <div>
          <h3 className="text-xl font-bold text-gray-800">{adminInfo.name}</h3>
          <p className="text-gray-600">Email: {adminInfo.email}</p>
          <p className="text-gray-600">Role: {adminInfo.role}</p>
          <button className="btn btn-primary btn-sm mt-3" onClick={() => setIsModalOpen(true)}>Edit Profile</button>
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="modal modal-open">
          <div className="modal-box bg-white">
            <h3 className="font-bold text-lg mb-4 text-purple-700">Edit Profile</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input {...register('name')} className="input input-bordered w-full" placeholder="Name" />
              <input type="file" {...register('photoFile')} className="file-input file-input-bordered w-full" />
              <input {...register('phone')} className="input input-bordered w-full" placeholder="Phone" />
              <button type="submit" className="btn btn-primary w-full mt-4">Save</button>
            </form>
            <button
              className="btn btn-sm btn-circle absolute right-2 top-2"
              onClick={() => setIsModalOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
