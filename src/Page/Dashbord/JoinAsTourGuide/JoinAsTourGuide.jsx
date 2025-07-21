import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import UseAuth from "../../../Hooks/UseAuth";

const JoinAsTourGuide = () => {
  const { register, handleSubmit, reset } = useForm();
  const { user } = UseAuth();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(
        "https://assignmen-12-server-side.vercel.app/tour-guide-applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...data,
            status: "pending",
            createdAt: new Date(),
            email: user?.email || "anonymous",
            applicantName: user?.displayName || "Unknown",
          }),
        }
      );

      const result = await res.json();

      if (result.insertedId) {
        Swal.fire({
          title: "Application submitted successfully!",
          icon: "success",
        });
        reset();
      }
    } catch (error) {
      console.error("Submission Error:", error);
      Swal.fire({
        title: "Error",
        text: "Something went wrong.",
        icon: "error",
      });
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-base-200 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Tour Guide Application
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Application Title */}
        <div>
          <label className="label">Application Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            placeholder="Ex: Enthusiastic Adventurer"
            className="input input-bordered w-full"
          />
        </div>

        {/* Motivation */}
        <div>
          <label className="label">Why do you want to be a Tour Guide?</label>
          <textarea
            {...register("reason", { required: true })}
            placeholder="Write your motivation..."
            className="textarea textarea-bordered w-full"
            rows={4}
          ></textarea>
        </div>
        <div>
          <label className="label">user Email</label>
          <p>{user.email}</p>
        </div>

        {/* CV Link */}
        <div>
          <label className="label">CV Link (Google Drive or others)</label>
          <input
            type="url"
            {...register("cvLink", { required: true })}
            placeholder="https://drive.google.com/..."
            className="input input-bordered w-full"
          />
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default JoinAsTourGuide;
