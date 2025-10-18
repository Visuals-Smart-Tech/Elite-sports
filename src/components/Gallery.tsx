import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router-dom"; // ✅ for redirect

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import volleyballImage from "@/assets/volleyball.jpg";
import footballImage from "@/assets/football.jpg";
import badmintonImage from "@/assets/badminton.jpg";
import cricketImage from "@/assets/cricket.jpg";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const navigate = useNavigate();

  const filters = ["All", "Volleyball", "Football", "Badminton", "Cricket", "Training"];

  const galleryItems = [
    { image: gallery1, category: "Training", title: "Multi-Sport Action" },
    { image: volleyballImage, category: "Volleyball", title: "Volleyball Court" },
    { image: footballImage, category: "Football", title: "Football Field" },
    { image: gallery2, category: "Training", title: "Expert Coaching" },
    { image: badmintonImage, category: "Badminton", title: "Badminton Court" },
    { image: cricketImage, category: "Cricket", title: "Cricket Pitch" },
    { image: gallery3, category: "Training", title: "Premium Facilities" },
  ];

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  // ✅ Redirect to booking page when clicked
  const handleItemClick = (category) => {
    navigate("/booking", { state: { selectedSport: category } });
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#05060b] via-[#0a0b10] to-[#05060b]">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-20 w-[28rem] h-[28rem] bg-fuchsia-500/15 blur-3xl rounded-full animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,200,255,0.5)]">
            Our Facilities
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mt-4 max-w-2xl mx-auto">
            Explore world-class courts & futuristic sports environments.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm uppercase tracking-wide transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-[0_0_15px_rgba(0,200,255,0.4)]"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={`${item.category}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleItemClick(item.category)}
              className="group relative overflow-hidden rounded-2xl cursor-pointer h-80 bg-white/5 border border-white/10 hover:shadow-[0_0_40px_rgba(0,200,255,0.3)] transition-all duration-500"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/80 text-white mb-2 backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Click to book your {item.category.toLowerCase()} session now.
                  </p>
                </div>
              </div>

              {/* Neon Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 blur-xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
