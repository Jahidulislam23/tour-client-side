
import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Loading from '../Components/Loading/Loading';
import UseAxios from '../Hooks/UseAxios';

const AllTripsPageDetails = () => {
  const { id } = useParams();
  const axiosSecure = UseAxios();

  const { data: guid = [], isLoading } = useQuery({
    queryKey: ['trip', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trips/${id}`);
      return res.data;
    }
  });

  if (isLoading) return <Loading />;

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
      <div className="card bg-base-100 w-96 shadow-sm py-6 gap-6">
        <figure>
          <img
            src={guid.photos}
            alt={guid.title}
            className="w-full h-64 object-cover rounded-lg"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{guid.title}</h2>
          <p className="text-xl font-semibold">${guid.price}</p>
        </div>
      </div>
    </div>
  );
};

export default AllTripsPageDetails;
