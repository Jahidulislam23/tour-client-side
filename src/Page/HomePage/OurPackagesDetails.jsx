import React from "react";
import { Link, useLoaderData } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Loading from "../../Components/Loading/Loading";
// ✅ react-router-dom use korte hobe

const OurPackagesDetails = () => {
  const data = useLoaderData();
  // console.log("ai gola amamr data", data?.data);
        const  axiosSecure = useAxiosSecure()

  const { data: guides = [], isLoading } = useQuery({
    queryKey: ['tour-guides'],
    queryFn: async () => {
      const res = await axiosSecure.get('/tour-guides');
      return res.data;
    }
  });
  if (isLoading) return <Loading/>;
  return (
    <div className="card bg-base-100 w-full max-w-4xl mx-auto shadow-sm my-8">
      {/* ✅ Photos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-4">
        {data?.photos?.slice(0, 4).map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Tour place ${index + 1}`}
            className="w-full h-48 object-cover rounded"
          />
        ))}
      </div>

      <div className="card-body">
        <h2 className="card-title">{data?.tourType}</h2>
        <p className="text-lg font-medium">{data?.title}</p>

        {/* ✅ Tour Plan Accordion */}
        <div className="join join-vertical w-full bg-base-100">
          <div className="collapse collapse-arrow join-item border border-base-300">
            <input type="radio" name="my-accordion-4" defaultChecked />
            <div className="collapse-title font-semibold"><span className="text-blue-500 text-2xl">Day-1:</span>{data?.day1}</div>
            <div className="collapse-content text-sm">{data?.day_1}</div>
          </div>

          <div className="collapse collapse-arrow join-item border border-base-300">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold"><span className="text-blue-500 text-2xl">Day-2:</span>{data?.day2}</div>
            <div className="collapse-content text-sm">{data?.day_2}</div>
          </div>

          <div className="collapse collapse-arrow join-item border border-base-300">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold"><span className="text-blue-500 text-2xl">Day-3:</span>{data?.day3}</div>
            <div className="collapse-content text-sm">{data?.day_3}</div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 px-4 py-8">
              {guides.map((guide) => (
                <div key={guide._id} className="border shadow-lg p-4 rounded-xl">
                  <img src={guide.photo} className="w-full h-52 object-cover rounded-lg mb-3" alt={guide.name} />
                  <h2 className="text-xl font-bold">{guide.name}</h2>
                  <p>Email: {guide.email}</p>
                  <p>Experience: {guide.experience || 'Not provided'}</p>
                  <Link to={`/guide-profile/${guide._id}`}>
                    <button className="mt-3 btn btn-primary">Details</button>
                  </Link>
                </div>
              ))}
            </div>

        {/* ✅ Book Now Button */}
        <div className="card-actions justify-end mt-4">
          <Link to="/bookNew">
            <button className="btn btn-primary">Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OurPackagesDetails;
