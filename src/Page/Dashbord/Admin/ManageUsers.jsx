
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Select from 'react-select';

const roleOptions = [
  { value: "all", label: "All Roles" },
  { value: "tourist", label: "Tourist" },
  { value: "tour-guide", label: "Tour Guide" },
  { value: "admin", label: "Admin" },
];

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [applicationList, setApplicationList] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState(roleOptions[0]);

  const { refetch } = useQuery({
    queryKey: ["tour-guide-applications", search, selectedRole],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/tour-guide-applications?search=${search}&role=${selectedRole.value}`
      );
      setApplicationList(res.data);
      return res.data;
    },
  });

  const handleAccept = async (email) => {
    const confirm = await Swal.fire({
      title: 'Accept Application?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/tour-guide-applications/accept/${email}`);
        if (res.data.roleUpdated) {
          Swal.fire('Success', 'User promoted to Tour Guide.', 'success');
          setApplicationList(prev =>
            prev.map(app =>
              app.email === email ? { ...app, role: "tour-guide" } : app
            )
          );
        }
      } catch (err) {
        Swal.fire('Error', 'Something went wrong.', err);
      }
    }
  };

  const handleReject = async (email) => {
    const confirm = await Swal.fire({
      title: 'Reject Application?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/tour-guide-applications/${email}`);
        if (res.data.deletedCount > 0) {
          Swal.fire('Rejected', 'Application removed.', 'info');
          refetch();
        }
      } catch (err) {
        Swal.fire('Error', 'Something went wrong.', err);
      }
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setTimeout(() => {
      refetch();
    }, 300);
  };

  const handleRoleChange = (selected) => {
    setSelectedRole(selected);
    refetch();
  };

  return (
    <div className="overflow-x-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Tour Guide Applications</h2>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by Name or Email"
          className="input input-bordered w-full max-w-sm"
          value={search}
          onChange={handleSearchChange}
        />
        <Select
          options={roleOptions}
          value={selectedRole}
          onChange={handleRoleChange}
          className="w-52"
        />
      </div>

      {/* Table */}
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>No</th>
            <th>Title</th>
            <th>Reason</th>
            <th>CV Link</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applicationList.map((app, index) => (
            <tr key={app._id}>
              <td>{index + 1}</td>
              <td>{app.title}</td>
              <td>{app.reason}</td>
              <td>
                <a href={app.cvLink} target="_blank" rel="noreferrer" className="text-blue-500 underline">
                  View CV
                </a>
              </td>
              <td>{app.email}</td>
              <td>
                <span className="badge badge-neutral">{app.role}</span>
              </td>
              <td className="flex gap-2">
                <button onClick={() => handleAccept(app.email)} className="btn btn-success btn-xs">
                  Accept
                </button>
                <button onClick={() => handleReject(app.email)} className="btn btn-error btn-xs">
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

export default ManageUsers;


