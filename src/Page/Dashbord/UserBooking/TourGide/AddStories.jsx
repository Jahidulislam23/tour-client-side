import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import UseAuth from "../../../../Hooks/UseAuth";

const AddStories = () => {
  const { user } = UseAuth();
  const { register, handleSubmit, reset } = useForm();
  const [uploading, setUploading] = useState(false);

  const imgbbKey = `${import.meta.env.VITE_images_upload_key}`; // Replace with your imgbb key

  const onSubmit = async (data) => {
    setUploading(true);
    const images = data.images;
    const uploadedUrls = [];

    try {
      for (const image of images) {
        const formData = new FormData();
        formData.append("image", image);
        const res = await fetch(
          `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
          {
            method: "POST",
            body: formData,
          }
        );
        const result = await res.json();
        if (result.success) {
          uploadedUrls.push(result.data.url);
        }
      }

      const storyData = {
        title: data.title,
        content: data.content,
        images: uploadedUrls,
        createdAt: new Date(),
        email: user.email,
      };

      // Replace this with your backend API call
      const saveRes = await fetch(
        "https://assignmen-12-server-side.vercel.app/api/stories",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(storyData),
        }
      );

      const saveResult = await saveRes.json();
      if (saveResult.insertedId) {
        Swal.fire("Success!", "Your story has been added!", "success");
        reset();
        // navigate("/dashboard/manageStories");
      }
    } catch (err) {
      console.error("Upload error:", err);
      Swal.fire("Error", "Failed to add story", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-base-200 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Share Your Travel Story
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title */}
        <div>
          <label className="label">Story Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            placeholder="Ex: My Trip to Cox's Bazar"
            className="input input-bordered w-full"
          />
        </div>

        {/* Content */}
        <div>
          <label className="label">Your Story</label>
          <textarea
            {...register("content", { required: true })}
            placeholder="Write your story here..."
            className="textarea textarea-bordered w-full"
            rows={6}
          ></textarea>
        </div>

        {/* Images */}
        <div>
          <label className="label">Upload Images (Multiple)</label>
          <input
            type="file"
            {...register("images", { required: true })}
            accept="image/*"
            multiple
            className="file-input file-input-bordered w-full"
          />
        </div>
        <div>
          <h4 className="border">{user.email}</h4>
        </div>
        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Submit Story"}
        </button>
      </form>
    </div>
  );
};

export default AddStories;
