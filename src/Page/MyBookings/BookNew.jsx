import React from 'react';
import { useForm } from "react-hook-form";
import { useState } from "react";
import Swal from 'sweetalert2';
import UseAuth from '../../Hooks/UseAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useNavigate } from 'react-router';

const BookNew = () => {
    const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const onSubmit = async (data) => {
    setLoading(true);
    const fromData = {
      ...data,
      packageName: data.packageName,
      guideName: data.guideName,
      tourDate: data.tourDate,
      price: parseFloat(data.price),
      userEmail: user.email,
      touristName: user.displayName,
      touristPhoto: user.photoURL,
      status: "pending",
    };

    axiosSecure.post('/booking', fromData)
      .then(res => {
        console.log(res.data);
        if (res.data.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Booking added successfully!",
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
          });
          reset();
        }
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-base-200 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Book Your Tour</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Read-Only Tourist Info */}
        <div>
          <label className="label">Tourist Name</label>
          <input
            type="text"
            value={user?.displayName}
            readOnly
            className="input input-bordered w-full bg-gray-100"
          />
        </div>

        <div>
          <label className="label">Tourist Email</label>
          <input
            type="email"
            value={user?.email}
            readOnly
            className="input input-bordered w-full bg-gray-100"
          />
        </div>

        <div>
          <label className="label">Tourist Photo URL</label>
          <input
            type="url"
            value={user?.photoURL}
            readOnly
            className="input input-bordered w-full bg-gray-100"
          />
        </div>

        {/* Tour Package Selection */}
        <div>
          <label className="label">Tour Package</label>
          <input {...register("packageName", { required: true })} className="input input-bordered w-full">
          </input>
          {errors.packageName && <p className="text-red-500 text-sm">Package is required</p>}
        </div>

        {/* Tour Guide Name */}
        <div>
          <label className="label">Tour Guide Name</label>
          <input type="text" {...register("guideName", { required: true })} className="input input-bordered w-full" />
          {errors.guideName && <p className="text-red-500 text-sm">Guide name is required</p>}
        </div>

        {/* Tour Date */}
        <div>
          <label className="label">Tour Date</label>
          <input type="date" {...register("tourDate", { required: true })} className="input input-bordered w-full" />
          {errors.tourDate && <p className="text-red-500 text-sm">Tour date is required</p>}
        </div>

        {/* Price */}
        <div>
          <label className="label">Tour Price</label>
          <input type="number" {...register("price", { required: true, min: 0 })} className="input input-bordered w-full" />
          {errors.price && <p className="text-red-500 text-sm">Valid price is required</p>}
        </div>

        {/* Submit */}
        <button onClick={()=>navigate('/dashboard/myBookingPage')} type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? "Submitting..." : "Book Now"}
        </button>
      </form>
    </div>
  );
};

export default BookNew;
