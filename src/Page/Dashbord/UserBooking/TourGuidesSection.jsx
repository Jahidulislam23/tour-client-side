import { useQuery } from '@tanstack/react-query';
import React from 'react';
import Loading from '../../../Components/Loading/Loading';
import { Link } from 'react-router';
import UseAxios from '../../../Hooks/UseAxios';
import { motion } from "framer-motion";

const TourGuidesSection = () => {
      const  axiosSecure = UseAxios()
  const { data: guides = [], isLoading } = useQuery({
    queryKey: ['tour-guides'],
    queryFn: async () => {
      const res = await axiosSecure.get('/tour-guides');
      console.log(res.data)
      return res.data;
    } 
  });

  if (isLoading) return <Loading/>;
    return (
            <div className="grid md:grid-cols-3 gap-6 px-4 py-8">
      {guides.map((guide) => (
        <div key={guide._id} className="border shadow-lg p-4 rounded-xl">
          
          <motion.figure
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="overflow-hidden"
        >
          <img src={guide.photo} className="w-full h-52 object-cover rounded-lg mb-3" alt={guide.name} />
        </motion.figure>
          <h2 className="text-xl font-bold">{guide.displayName}</h2>
          <p>Email: {guide.email}</p>
          <p>Experience: {guide.experience || 'Not provided'}</p>
          <Link to={`/guide-profile/${guide._id}`}>
            <button className="mt-3 btn btn-primary hover:bg-red-500">Details</button>
          </Link>
        </div>
      ))}
    </div>
    );
};

export default TourGuidesSection;



