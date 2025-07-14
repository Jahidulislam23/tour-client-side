import { useQuery } from '@tanstack/react-query';
import React from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../Hooks/useAxiosSecure';
import UseAuth from '../../../../Hooks/UseAuth';

const MyAssignedTours = () => {
      const axiosSecure = useAxiosSecure();
  const { user } = UseAuth();

  // Load assigned tours (guideName matches logged-in user)
  const { data: assignedTours = [], refetch } = useQuery({
    queryKey: ["assigned-tours", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/booking?email=${user.email}`);
      return res.data;
    },
  });

  // Accept booking
  const handleAccept = async (id) => {
    try {
      const res = await axiosSecure.patch(`/booking/${id}`, {
        status: "Accepted",
      });
      if (res.data.modifiedCount > 0) {
        Swal.fire("Success", "Booking accepted", "success");
        refetch();
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  // Reject booking
  const handleReject = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You are about to reject this tour",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Reject",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/booking/${id}`, {
          status: "Rejected",
        });
        if (res.data.modifiedCount > 0) {
          Swal.fire("Rejected", "Booking has been rejected", "success");
          refetch();
        }
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };
    return (
            <div className="overflow-x-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">My Assigned Tours</h2>
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>No</th>
            <th>Package Name</th>
            <th>Tourist Name</th>
            <th>Tour Date</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {assignedTours.map((tour, index) => (
            <tr key={tour._id}>
              <td>{index + 1}</td>
              <td>{tour.packageName || "N/A"}</td>
              <td>{tour.touristName || "N/A"}</td>
              <td>{tour.tourDate}</td>
              <td>${tour.price}</td>
              <td>
                <span
                  className={`badge ${
                    tour.status === "Accepted"
                      ? "badge-success"
                      : tour.status === "Rejected"
                      ? "badge-error"
                      : "badge-warning"
                  }`}
                >
                  {tour.status}
                </span>
              </td>
              <td className="flex flex-col lg:flex-row gap-2">
                <button
                  onClick={() => handleAccept(tour._id)}
                  disabled={tour.status !== "In Review"}
                  className="btn btn-sm btn-success text-white disabled:opacity-50"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(tour._id)}
                  disabled={tour.status !== "In Review"}
                  className="btn btn-sm btn-error text-white disabled:opacity-50"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    );
};

export default MyAssignedTours;