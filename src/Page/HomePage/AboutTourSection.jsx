import { motion } from "framer-motion";

const AboutTourSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 via-white to-blue-50 py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Animated Image */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Tour Destination"
            className="w-full h-96 object-cover"
          />
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Your Next Adventure Awaits
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Embark on a journey of discovery and excitement. Our carefully crafted
            tours bring you closer to nature, culture, and unforgettable
            experiences. Whether you’re a thrill-seeker or a relaxation lover,
            we’ve got the perfect adventure for you.
          </p>

          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-blue-500 text-xl">✔</span>
              Personalized Packages
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-500 text-xl">✔</span>
              Expert Tour Guides
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-500 text-xl">✔</span>
              Seamless Bookings
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-500 text-xl">✔</span>
              24/7 Support
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="btn btn-primary btn-lg shadow-lg hover:scale-105 transition-transform">
              Explore Tours
            </button>
            <button className="btn btn-outline btn-secondary btn-lg hover:scale-105 transition-transform">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTourSection;
