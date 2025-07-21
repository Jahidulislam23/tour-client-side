import { motion } from "framer-motion";

const WebsiteOverviewSplit = () => {
  return (
    <section className="bg-base-100 py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Video Section */}
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1], 
            opacity: [0.9, 1, 0.9] 
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <img src="https://i.ibb.co/VpPtMVzg/pexels-chandi-saha-706198694-19591577.jpg" alt="" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          animate={{ 
            opacity: [0.8, 1, 0.8],
            y: [0, -10, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="space-y-5"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary">
            Discover Trendy Travel
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We bring you the most exciting travel packages, expert guides, and
            authentic experiences. Whether you're seeking adventure, relaxation,
            or cultural exploration, we've got you covered.
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Handpicked tour packages worldwide</li>
            <li>Expert local tour guides</li>
            <li>Secure online booking and payment</li>
          </ul>

          <div className="flex gap-4 mt-6">
            <button className="btn btn-primary btn-lg">Start Exploring</button>
            <button className="btn btn-outline btn-secondary btn-lg">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WebsiteOverviewSplit;
