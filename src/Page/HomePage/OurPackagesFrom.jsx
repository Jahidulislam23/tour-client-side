import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const OurPackagesFrom = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    // Combine the individual photo inputs into a photos array
    const tripData = {
      title: data.title,
      tourType: data.tourType,
      price: parseFloat(data.price),
      photos: [data.photo1, data.photo2, data.photo3, data.photo4],
      day1: data.day1,
      day_1: data.day_1,
      day2: data.day2,
      day_2: data.day_2,
      day3: data.day3,
      day_3: data.day_3,
    };

    try {
      const res = await fetch(
        "https://assignmen-12-server-side.vercel.app/api/trips",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(tripData),
        }
      );

      const result = await res.json();
      if (result.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Trip added successfully!",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
        });
        reset();
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to add trip",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
    <div
      className="max-w-6xl mx-auto p-6 rounded shadow-lg
                    bg-white dark:bg-gray-900
                    text-gray-900 dark:text-gray-100 "
    >
      <h2 className="text-2xl font-bold mb-4">Add New Trip</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Trip Photo URLs */}
        <div>
          <label className="block mb-1">Trip Photo URLs (4)</label>
          <input
            type="url"
            {...register("photo1", { required: "Photo 1 is required" })}
            placeholder="Photo URL 1"
            className="w-full border p-2 rounded mb-2
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="url"
            {...register("photo2", { required: "Photo 2 is required" })}
            placeholder="Photo URL 2"
            className="w-full border p-2 rounded mb-2
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="url"
            {...register("photo3", { required: "Photo 3 is required" })}
            placeholder="Photo URL 3"
            className="w-full border p-2 rounded mb-2
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="url"
            {...register("photo4", { required: "Photo 4 is required" })}
            placeholder="Photo URL 4"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {(errors.photo1 ||
            errors.photo2 ||
            errors.photo3 ||
            errors.photo4) && (
            <p className="text-red-500 text-sm">All 4 photos are required</p>
          )}
        </div>

        {/* Tour Type */}
        <div>
          <label className="block mb-1">Tour Type</label>
          <select
            {...register("tourType", { required: "Tour type is required" })}
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" className="text-gray-700 dark:text-gray-300">
              Select a type
            </option>
            <option value="Adventure">Adventure</option>
            <option value="Cultural">Cultural</option>
            <option value="Historical">Historical</option>
            <option value="Relaxation">Relaxation</option>
          </select>
          {errors.tourType && (
            <p className="text-red-500 text-sm">{errors.tourType.message}</p>
          )}
        </div>

        {/* Trip Title */}
        <div>
          <label className="block mb-1">Trip Title</label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            placeholder="Ex:  Beach Tour"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1">Price (USD)</label>
          <input
            type="number"
            {...register("price", {
              required: "Price is required",
              min: { value: 0, message: "Price must be positive" },
            })}
            placeholder="100"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.price && (
            <p className="text-red-500 text-sm">{errors.price.message}</p>
          )}
        </div>

        {/* Day 1 */}
        <div>
          <label className="block mb-1">Day 1 Que</label>
          <input
            type="text"
            {...register("day1", { required: "Day 1 question is required" })}
            placeholder="day-1 Tour"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day1 && (
            <p className="text-red-500 text-sm">{errors.day1.message}</p>
          )}
        </div>
        <div>
          <label className="block mb-1">Day 1 Ans</label>
          <input
            type="text"
            {...register("day_1", { required: "Day 1 answer is required" })}
            placeholder="day-1 Tour ans"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day_1 && (
            <p className="text-red-500 text-sm">{errors.day_1.message}</p>
          )}
        </div>

        {/* Day 2 */}
        <div>
          <label className="block mb-1">Day 2 Que</label>
          <input
            type="text"
            {...register("day2", { required: "Day 2 question is required" })}
            placeholder="day-2 Tour"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day2 && (
            <p className="text-red-500 text-sm">{errors.day2.message}</p>
          )}
        </div>
        <div>
          <label className="block mb-1">Day 2 ans</label>
          <input
            type="text"
            {...register("day_2", { required: "Day 2 answer is required" })}
            placeholder="day-2 Tour ans"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day_2 && (
            <p className="text-red-500 text-sm">{errors.day_2.message}</p>
          )}
        </div>

        {/* Day 3 */}
        <div>
          <label className="block mb-1">Day 3 Que</label>
          <input
            type="text"
            {...register("day3", { required: "Day 3 question is required" })}
            placeholder="day-3 Tour"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day3 && (
            <p className="text-red-500 text-sm">{errors.day3.message}</p>
          )}
        </div>
        <div>
          <label className="block mb-1">Day 3 ans</label>
          <input
            type="text"
            {...register("day_3", { required: "Day 3 answer is required" })}
            placeholder="day-3 Tour ans"
            className="w-full border p-2 rounded
                       border-gray-300 dark:border-gray-700
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.day_3 && (
            <p className="text-red-500 text-sm">{errors.day_3.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 dark:bg-green-500 text-white py-2 rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition"
        >
          Submit Trip
        </button>
      </form>
    </div>
    </div>
  );
};

export default OurPackagesFrom;
