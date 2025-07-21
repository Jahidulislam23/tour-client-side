import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Loading from '../../Components/Loading/Loading';
import UseAxios from '../../Hooks/UseAxios';

const GuideProfile = () => {
      const { id } = useParams();
  const  axiosSecure = UseAxios()

  const { data: guide = {}, isLoading } = useQuery({
    queryKey: ['guide-profile', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/tour-guides/${id}`);
      console.log(res)
      return res.data;
      
    }
  });

  if (isLoading) return <Loading/>;
    return (
      <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
        <div className="card bg-base-100 w-96 shadow-sm items-center justify-center">
      <img src={guide.photo} className="rounded-xl" />
      <h1 className="text-3xl text-center font-bold mt-4">{guide.name}</h1>
      <p className="text-center mt-2 text-gray-600">{guide.email}</p>
      <p className="mt-4">name: {guide.name}</p>
      <p>created_at: {guide.created_at}</p>
    </div>
      </div>
    );
};

export default GuideProfile;