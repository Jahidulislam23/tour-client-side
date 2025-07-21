import React from "react";
import { useQuery } from "@tanstack/react-query";
import Loading from "../Components/Loading/Loading";
import { NavLink } from "react-router";
import UseAxios from "../Hooks/UseAxios";

const AllTripsPage = () => {
  const axiosSecure = UseAxios();

  const { data: guides = [], isLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: async () => {
      const res = await axiosSecure.get("/trips");
      return res.data;
    },
  });
  if(isLoading){
    return <Loading/>
  }
  return (
    <div className="grid md:grid-cols-3 grid-cols-1 gap-5 px-10 py-10">
      {
        guides.map(guid=><div key={guid._id} className="card bg-base-100 w-96 shadow-sm  py-6 gap-6">
        <figure>
          <img
            src={guid.photos}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{guid.title}</h2>
          <p>
            {guid.price}
          </p>
          <div className="card-actions justify-end">
            <NavLink to={`/allTripsPageDetails/${guid._id}`}>
                <button className="btn btn-primary">package details</button>
            </NavLink>
          </div>
        </div>
      </div>)
      }
    </div>
  );
};

export default AllTripsPage;
