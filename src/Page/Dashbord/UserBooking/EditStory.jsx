import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";

const EditStory = () => {
  const { id } = useParams();
  const { register, handleSubmit, setValue } = useForm();
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://assignmen-12-server-side.vercel.app/api/stories/${id}`)
      .then((res) => res.json())
      .then((story) => {
        setValue("title", story.title);
        setValue("content", story.content);
        setExistingImages(story.images || []);
        setLoading(false);
      });
  }, [id, setValue]);

  const onSubmit = async (data) => {
    const updatedStory = {
      title: data.title,
      content: data.content,
      images: existingImages, // Keep existing images
      updatedAt: new Date(),
    };

    try {
      const res = await fetch(
        `https://assignmen-12-server-side.vercel.app/api/stories/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedStory),
        }
      );

      const result = await res.json();
      if (result.modifiedCount > 0) {
        Swal.fire("Updated!", "Your story has been updated.", "success");
        navigate("/dashboard/manageStories");
      } else {
        Swal.fire("Notice", "No changes made.", "info");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong.", "error");
    }
  };

  if (loading) return <p className="text-center py-10">Loading story...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 bg-base-200 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Edit Your Story</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div>
          <label className="label">Story Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            placeholder="Update your title"
            className="input input-bordered w-full"
          />
        </div>

        {/* Content */}
        <div>
          <label className="label">Story Content</label>
          <textarea
            {...register("content", { required: true })}
            rows={5}
            placeholder="Update your story..."
            className="textarea textarea-bordered w-full"
          />
        </div>

        {/* Existing Images */}
        <div>
          <label className="label">Current Images</label>
          <div className="flex gap-2 flex-wrap">
            {existingImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Story"
                className="w-20 h-20 object-cover rounded"
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-full">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditStory;
