import React from 'react';
import { useLoaderData } from 'react-router';

const AllStories = () => {
    const data =useLoaderData()
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data?.map((story) => (
        <div key={story._id} className="card bg-base-100 w-full shadow-lg">
          <figure className="px-6 pt-6">
            <div className="flex gap-2 flex-wrap justify-center">
              {story.images?.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Story"
                  className="w-24 h-24 object-cover rounded"
                />
              ))}
            </div>
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{story.title}</h2>
            <p>{story.content}</p>
            <p>{story.email}</p>
            <p className="text-sm text-gray-500">
              {new Date(story.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
    );
};

export default AllStories;