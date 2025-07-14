import React from "react";
import { Link } from "react-router";

const OurPackages = (user) => {
    const {photos,tourType,title,price} =user.user;
    // const navigate = useNavigate()
    // console.log('amar kace sob gola data ase',user.user)
  return (
    <div>
        <div className="card bg-base-100  shadow-sm ">
      <figure>
        <img
          src={photos}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <h2>
          {tourType}
        </h2>
        <h2>
          ${price}
        </h2>
        {/* onClick={()=>navigate("/packageDetails")} */}
        <div className="card-actions justify-end">
          <Link to={`/OurPackagesDetails/${user.user._id}`}>
          <button  className="btn btn-primary">view details </button>
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
};

export default OurPackages;
