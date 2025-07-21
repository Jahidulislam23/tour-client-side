// import { useQuery } from '@tanstack/react-query';
// import React, { useState } from 'react';
// import Swal from 'sweetalert2';
// import useAxiosSecure from '../../../Hooks/useAxiosSecure';

// const ManageCandidates = () => {
//   const axiosSecure = useAxiosSecure();
//   const [applicationList, setApplicationList] = useState([]);

//   const { data: applications = [], refetch } = useQuery({
//     queryKey: ["guide-applications"],
//     queryFn: async () => {
//       const res = await axiosSecure.get("/guide-applications");
//       setApplicationList(res.data);
//       return res.data;
//     },
//   });

// const handleAccept = async (email) => {
//   const confirm = await Swal.fire({
//     title: 'Accept Application?',
//     icon: 'question',
//     showCancelButton: true,
//     confirmButtonText: 'Yes',
//   });

//   if (confirm.isConfirmed) {
//     try {
//       const res = await axiosSecure.patch(`/guide-applications/accept/${email}`);
//       console.log("EMAIL GOING TO BACKEND:", email);
//       if (res.data.roleUpdated) {
//         Swal.fire('Success', 'User promoted to Tour Guide.', 'success');

//         // safer UI update
//         setApplicationList((prevList) => {
//           return prevList.map((app) => {
//             if (app.email === email) {
//               return { ...app, role: "tour_guide" };
//             }
//             return app;
//           });
//         });

//       } else {
//         Swal.fire('Warning', 'No changes made.', 'warning');
//       }
//     } catch (err) {
//       console.error("Accept Error:", err);  // helpful debug
//       Swal.fire('Error', 'Something went wrong.', err.message || err);
//     }
//   }
// };


//   const handleReject = async (email) => {
//     const confirm = await Swal.fire({
//       title: 'Reject Application?',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonText: 'Yes',
//     });

//     if (confirm.isConfirmed) {
//       try {
//         const res = await axiosSecure.delete(`/guide-applications/${email}`);
//         if (res.data.deletedCount > 0) {
//           Swal.fire('Rejected', 'Application removed.', 'info');
//           setApplicationList(prev => prev.filter(app => app.email !== email));
//           refetch()
//         } else {
//           Swal.fire('Warning', 'No application deleted.', 'warning');
//         }
//       } catch (err) {
//         Swal.fire('Error', 'Something went wrong.', err.message || err);
//       }
//     }
//   };

//   return (
//     <div className="overflow-x-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Tour Guide Applications</h2>
//       <table className="table table-zebra w-full">
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Title</th>
//             <th>Email</th>
//             <th>Reason</th>
//             <th>Role</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {applicationList.map((app, index) => (
//             <tr key={app._id}>
//               <td>{index + 1}</td>
//               <td>{app.title}</td>
//               <td>{app.email}</td>
//               <td>{app.reason}</td>
//               <td>
//                 <span className="badge badge-neutral">{app.role}</span>
//               </td>
//               <td className="flex gap-2">
//                 <button onClick={() => handleAccept(app.email)} className="btn btn-success btn-xs">
//                   Accept
//                 </button>
//                 <button onClick={() => handleReject(app.email)} className="btn btn-error btn-xs">
//                   Reject
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageCandidates;
// 
import React from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

const ManageCandidates = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Load guide applications
  const { data: applications = [] } = useQuery({
    queryKey: ["guide-applications"],
    queryFn: async () => {
      const res = await axiosSecure.get("/guide-applications");
      return res.data;
    },
  });

  // Accept application

const handleAccept = async (email) => {
  const confirm = await Swal.fire({
    title: "Accept Application?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes",
  });

  if (confirm.isConfirmed) {
    try {
      const res = await axiosSecure.patch(`/guide-applications/${email}`);
      if (res.data.success) {
        Swal.fire("Accepted", "User promoted to Tour Guide", "success");
        queryClient.setQueryData(["guide-applications"], (oldData) =>
          oldData.map((app) =>
            app.email === email ? { ...app, role: "tour-guide" } : app
          )
        );
      } else {
        Swal.fire("No Change", "User was already a Tour Guide", "info");
      }
    } catch (error) {
      Swal.fire("Error", "Failed to accept application", error);
    }
  }
};


  // Reject application
  const handleReject = async (email) => {
    const confirm = await Swal.fire({
      title: "Reject Application?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Reject",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.delete(
          `/guide-applications/reject/${email}`
        );
        if (res.data.deletedCount > 0) {
          Swal.fire("Rejected", "Application removed", "success");

          // Remove from UI instantly
          queryClient.setQueryData(["guide-applications"], (oldData) =>
            oldData.filter((app) => app.email !== email)
          );
        }
      } catch (error) {
        Swal.fire("Error", "Failed to reject", error);
      }
    }
  };

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">Tour Guide Applications</h2>
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>No</th>
            <th>Email</th>
            <th>Current Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((applicant, index) => (
            <tr key={applicant._id}>
              <td>{index + 1}</td>
              <td>{applicant.email}</td>
              <td>
                {applicant.role === "tour-guide" ? (
                  <span className="badge badge-success">Tour Guide</span>
                ) : (
                  <span className="badge badge-info">Tourist</span>
                )}
              </td>
              <td className="flex gap-2">
                <button
                  onClick={() => handleAccept(applicant.email)}
                  className="btn btn-sm btn-success text-white"
                  disabled={applicant.role === "tour-guide"}
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(applicant.email)}
                  className="btn btn-sm btn-error text-white"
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

export default ManageCandidates;

