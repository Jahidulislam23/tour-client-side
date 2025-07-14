import React from "react";
import { Link, useLoaderData } from "react-router";

const OurPackagesDetails = () => {
  const data = useLoaderData();
  //   const [tour, setTour] = useState(data)
  console.log("ai gola amamr data", data?.data);
  return (
    <div className="card bg-base-100 w-6xl items-center justify-center mx-auto shadow-sm">
      <figure>
        <img src={data?.photos} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{data?.tourType}</h2>
        <p>{data?.title}</p>
        <div className="join join-vertical w-6xl bg-base-100">
          <div className="collapse collapse-arrow join-item border-base-300 border">
            <input type="radio" name="my-accordion-4" defaultChecked />
            <div className="collapse-title font-semibold">
              {data?.day1}
            </div>
            <div className="collapse-content text-sm">
              {data?.day_1}
            </div>
          </div>
          <div className="collapse collapse-arrow join-item border-base-300 border">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold">
              {data?.day2}
            </div>
            <div className="collapse-content text-sm">
              {data?.day_2}
            </div>
          </div>
          <div className="collapse collapse-arrow join-item border-base-300 border">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold">
              {data?.day3}
            </div>
            <div className="collapse-content text-sm">
              {data?.day_3}
            </div>
          </div>
        </div>
        <div className="card-actions justify-end">
          <Link to="/bookNew">
            <button className="btn btn-primary">Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OurPackagesDetails;
