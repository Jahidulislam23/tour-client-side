import { useQuery } from '@tanstack/react-query';
import React from 'react';
import UseAuth from '../../../Hooks/UseAuth';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { Link,  } from 'react-router';
import { useForm } from 'react-hook-form';

const MyBookingPage = () => {
    const { refetch } = useForm();
    const {user} = UseAuth()
    const axiosSecure = useAxiosSecure();
    
    const {data:booking=[]} = useQuery({
        queryKey:['user-booking',user.email],
        queryFn:async()=>{
            const res = await axiosSecure.get(`/booking?email=${user.email}`);
            return res.data
        }
    })
    const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    });
    
    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/booking/${id}`, {
        });
        refetch()
        if (res.data.modifiedCount > 0) {
          Swal.fire("Cancelled!", "Booking status is now pending.", "success");
          refetch(); // Refresh table data
        }
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };
    return (
          <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>No</th>
            <th>Package Name</th>
            <th>Guide Name</th>
            <th>Tour Date</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {booking?.map((booking, index) => (
            <tr key={booking._id}>
              <td>{index + 1}</td>
              <td>{booking.packageName || <span className="text-gray-400">N/A</span>}</td>
              <td>{booking.guideName}</td>
              <td>{booking.tourDate}</td>
              <td>
                <span
                  className={`font-semibold ${
                    booking.status === "paid" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  ${booking.price} ({booking.status === "paid" ? "Paid" : "Unpaid"})
                </span>
              </td>
              <td>
                <span
                  className={`badge ${
                    booking.status === "Accepted"
                      ? "badge-success"
                      : booking.status === "Rejected"
                      ? "badge-error"
                      : "badge-warning"
                  }`}
                >
                  {booking.status}
                </span>
              </td>
              <td className="flex flex-col lg:flex-row gap-2">
                {/* <Link to={`/dashboard/bookings/${booking._id}`} className="btn btn-sm btn-info text-white">
                  View
                </Link> */}
                {booking.status !== "paid" && (
                  <>
                    <Link
                      to={`/dashboard/payment/${booking._id}`}
                      className="btn btn-sm btn-success text-white"
                    >
                      Pay
                    </Link>
                    <button
                      onClick={() => handleCancel(booking._id)}
                      className="btn btn-sm btn-error text-white"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    );
};

export default MyBookingPage;