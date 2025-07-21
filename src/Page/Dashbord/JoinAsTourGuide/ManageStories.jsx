import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const ManageStories = () => {
  const stories = useLoaderData();
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(
          `https://assignmen-12-server-side.vercel.app/api/stories/${id}`,
          {
            method: "DELETE",
          }
        );
        const result = await res.json();
        if (result.deletedCount > 0) {
          Swal.fire("Deleted!", "Your story has been removed.", "success");
          window.location.reload(); // simple way to refresh data
        }
      } catch (err) {
        console.error(err);
        Swal.fire("Error", "Failed to delete story", "error");
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {stories?.map((story) => (
        <div key={story._id} className="card bg-base-100 w-full shadow-lg">
          <figure className="px-6 pt-6">
            <div className="flex gap-2 flex-wrap justify-center">
              {story.images?.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Story"
                  className="w-24 h-24 object-cover rounded"
                />
              ))}
            </div>
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{story.title}</h2>
            <p>{story.content}</p>
            <p>{story.email}</p>
            <p className="text-sm text-gray-500">
              {new Date(story.createdAt).toLocaleString()}
            </p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate(`/dashboard/edit-story/${story._id}`)}
                className="btn btn-primary btn-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(story._id)}
                className="btn btn-error btn-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ManageStories;
