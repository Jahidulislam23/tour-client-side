
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import UseAuth from "../../../../Hooks/UseAuth";
import Loading from "../../../../Components/Loading/Loading";

const MyAssignedTours = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = UseAuth();

  const [page, setPage] = useState(1);
  const limit = 5;

  const {
    data,
    isLoading,
    refetch,
    isError,
  } = useQuery({
    queryKey: ["assigned-tours", user.email, page],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/booking?email=${user.email}&page=${page}&limit=${limit}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  const assignedTours = data?.bookings || [];
  const totalPages = data?.totalPages || 1;

  const handleAccept = async (id) => {
    try {
      const res = await axiosSecure.patch(`/booking/${id}`, { status: "Accepted" });
      if (res.data.modifiedCount > 0) {
        Swal.fire("Success", "Tour Accepted", "success");
        refetch();
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", error);
    }
  };

  const handleReject = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You are about to reject this tour.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Reject",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/booking/${id}`, { status: "Rejected" });
        if (res.data.modifiedCount > 0) {
          Swal.fire("Rejected", "Tour has been rejected", "success");
          refetch();
        }
      } catch (error) {
        Swal.fire("Error", "Something went wrong", error);
      }
    }
  };

  if (isLoading) return <Loading />;

  if (isError)
    return <p className="text-center py-10 text-red-500">Failed to load assigned tours.</p>;

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">My Assigned Tours</h2>
      <table className="table w-full table-zebra">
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
              <td>{(page - 1) * limit + index + 1}</td>
              <td>{tour.packageName}</td>
              <td>{tour.touristName}</td>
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
                  disabled={tour.status !== "in-review"}
                  className="btn btn-sm btn-success text-white disabled:opacity-50"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(tour._id)}
                  className="btn btn-sm btn-error text-white"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-3 mt-6">
        <button
          className="btn btn-outline"
          // disabled={page === 1}
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
        >
          Previous
        </button>
        <span className="btn btn-disabled">{page}</span>
        <button
          className="btn btn-outline"
          // disabled={page === totalPages}
          onClick={() => setPage((old) => Math.min(old + 1, totalPages))}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MyAssignedTours;
