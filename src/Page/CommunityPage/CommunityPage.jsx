import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FacebookShareButton, FacebookIcon } from 'react-share';
import { useNavigate } from 'react-router';
import UseAuth from '../../Hooks/UseAuth';
import Loading from '../../Components/Loading/Loading';
import UseAxios from '../../Hooks/UseAxios';

const CommunityPage = () => {
  const axiosSecure = UseAxios();
  const { user } = UseAuth();
  const navigate = useNavigate();

  const { data: stories = [], isLoading, isError } = useQuery({
    queryKey: ['all-stories'],
    queryFn: async () => {
      const res = await axiosSecure.get('/api/stories');
      console.log(res.data)
      return res.data;
    }
  });

  // const handleShareClick = (e) => {
  //   if (!user) {
  //     e.preventDefault();
  //     navigate('/login');
  //   }
  // };

  if (isLoading) return <Loading />;
  if (isError) return <p className="text-center text-red-500">Failed to load stories.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Community Stories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div key={story._id} className="card bg-base-200 shadow-xl p-4 flex flex-col">
            <figure>
              <img src={story.images} alt={story.title} className="w-full h-48 object-cover rounded-lg" />
            </figure>
            <div className="card-body p-4">
              <h2 className="card-title">{story.title}</h2>
              <p className="text-sm text-gray-600 mb-2">By {story.author}</p>
              <p className="flex-grow">{story.content.slice(0, 100)}...</p>
              <div className="mt-4 flex justify-between items-center">
                {user ? <FacebookShareButton
                  url={`${window.location.origin}/story/${story._id}`}
                  quote={story.title}
                  // onClick={(e) => handleShareClick(e, `${window.location.origin}/story/${story._id}`)}
                >
                  <FacebookIcon size={32} round />
                </FacebookShareButton> : (
              <button
                onClick={() => navigate('/register')}
                className="btn btn-sm btn-outline btn-primary"
              >
                Login to Share
              </button>
            )
            }
                <button
                  
                  className="btn btn-primary btn-sm"
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityPage;
