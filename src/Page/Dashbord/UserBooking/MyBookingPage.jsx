
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import UseAuth from "../../../Hooks/UseAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link } from "react-router";
import Loading from "../../../Components/Loading/Loading";

const MyBookingPage = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const limit = 5; 

  const {
    data,
    refetch,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["user-booking", user.email, page],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/booking?email=${user.email}&page=${page}&limit=${limit}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  const bookings = data?.bookings || [];
  const totalPages = data?.totalPages || 1;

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
        const res = await axiosSecure.delete(`/booking/${id}`);
        refetch();
        if (res.data.modifiedCount > 0 || res.data.deletedCount > 0) {
          Swal.fire("Cancelled!", "Booking has been removed.", "success");
        }
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  if (isLoading) return <Loading/>;
  if (isError) return <p className="text-center py-10">Error loading bookings</p>;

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
          {bookings.map((booking, index) => (
            <tr key={booking._id}>
              <td>{(page - 1) * limit + index + 1}</td>
              <td>{booking.packageName || <span className="text-gray-400">N/A</span>}</td>
              <td>{booking.guideName}</td>
              <td>{booking.tourDate}</td>
              <td>
                <span
                  className={`font-semibold ${
                    booking.status === "in-review" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  ${booking.price} ({booking.status === "in-review" ? "in-review" : "Unpaid"})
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
                <Link
                  to={booking.status === "in-review" ? "#" : `/dashboard/payment/${booking._id}`}
                  className={`btn btn-sm text-white ${
                    booking.status === "in-review"
                      ? "btn-success opacity-50 cursor-not-allowed pointer-events-none"
                      : "btn-success"
                  }`}
                >
                  Pay
                </Link>
                <button
                  onClick={() => handleCancel(booking._id)}
                  className="btn btn-sm btn-error text-white"
                >
                  Cancel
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

export default MyBookingPage;

