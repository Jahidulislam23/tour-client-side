// import React from "react";
// import { Link } from "react-router";
// import { motion } from "framer-motion";

// const OurPackages = (user) => {
//     const {photos,tourType,title,price} =user.user;
//   return (
//     <div>
//         <div className="card bg-base-100  shadow-sm ">
//       <motion.div
//           animate={{ 
//             scale: [1, 1.05, 1], 
//             opacity: [0.9, 1, 0.9] 
//           }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           className="rounded-2xl overflow-hidden shadow-lg"
//         >
//           <figure>
//         <img
//           src={photos}
//           alt="Shoes"
//         />
//       </figure>
//         </motion.div>
//       <div className="card-body">
//         <h2 className="card-title">{title}</h2>
//         <h2>
//           {tourType}
//         </h2>
//         <h2>
//           ${price}
//         </h2>
//         {/* onClick={()=>navigate("/packageDetails")} */}
//         <div className="card-actions justify-end">
//           <Link to={`/OurPackagesDetails/${user.user._id}`}>
//           <button  className="btn btn-primary">view details </button>
//           </Link>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default OurPackages;

import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const OurPackages = (user) => {
  const { photos, tourType, title, price } = user.user;

  return (
    <div>
      <div className="card bg-base-100 shadow-sm overflow-hidden rounded-xl">
        <motion.figure
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="overflow-hidden"
        >
          <img
            src={photos}
            alt={title}
            className="w-full h-48 object-cover"
          />
        </motion.figure>

        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <h2>{tourType}</h2>
          <h2>${price}</h2>
          <div className="card-actions justify-end">
            <Link to={`/OurPackagesDetails/${user.user._id}`}>
              <button className="btn btn-primary">View Details</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPackages;
