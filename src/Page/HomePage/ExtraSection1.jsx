import { motion } from "framer-motion";


const ExtraSection1 = () => {
  return (
    <div className="text-center bg-gradient-to-r from-blue-50 via-white to-blue-50 py-20 px-4">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold text-blue-500 mb-6"
      >
        Welcome to Tour Travel
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed"
      >
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
        totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex justify-center gap-6"
      >
        <button className="btn btn-outline btn-primary btn-lg shadow-lg hover:scale-105 transition-transform">
          Browse Features
        </button>
        <button className="btn btn-outline btn-secondary btn-lg shadow-lg hover:scale-105 transition-transform">
          Purchase Theme
        </button>
      </motion.div>
    </div>
  );
};

export default ExtraSection1;
