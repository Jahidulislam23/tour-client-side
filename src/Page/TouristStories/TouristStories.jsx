import { useQuery } from '@tanstack/react-query';
import { FacebookShareButton, FacebookIcon } from 'react-share';
import { useNavigate, Link } from 'react-router';
import UseAuth from '../../Hooks/UseAuth';
import UseAxios from '../../Hooks/UseAxios';

const TouristStories = () => {
  const { user } = UseAuth();
  const navigate = useNavigate();
  const axiosSecure = UseAxios();

  // ৪টি র‍্যান্ডম স্টোরি লোড করা
  const { data: stories = [] } = useQuery({
    queryKey: ['random-stories'],
    queryFn: async () => {
      const res = await axiosSecure.get('/api/storiesCard');
      return res.data;
    }
  });

  return (
    <div className="p-6 bg-gray-50 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Tourist Stories</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stories.map((story) => (
          <div key={story._id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
            <img src={story.images} alt={story.title} className="w-full h-48 object-cover rounded-md mb-3" />
            <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
            <h3 className="text-xl font-semibold mb-2">{story.content}</h3>
            <h3 className="text-xl font-semibold mb-2">{story.email}</h3>
            {/* <p className="text-gray-600 mb-3">{story.description.slice(0, 100)}...</p> */}

            {user ? (
              <FacebookShareButton
                url={`https://yourwebsite.com/story/${story._id}`}
                quote={story.title}
              >
                <FacebookIcon size={32} round />
              </FacebookShareButton>
            ) : (
              <button
                onClick={() => navigate('/register')}
                className="btn btn-sm btn-outline btn-primary"
              >
                Login to Share
              </button>
            )}
          </div>
        ))}
      </div>

      {/* All Stories Button */}
      <div className="text-center mt-6">
        <Link to="/allStories" className="btn btn-primary">
          All Stories
        </Link>
      </div>
    </div>
  );
};

export default TouristStories;
