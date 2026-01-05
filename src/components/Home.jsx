import React from "react";
import { FaLocationDot } from "react-icons/fa6";

const homeImage = "/homeImage.jpg";

const Home = () => {
  return (
    <div className="relative h-[100vh]">
      <img
        src={homeImage}
        className="w-full h-full object-cover"
        alt="Luxury Home"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/60 flex items-center justify-center">
        <div className="text-center text-white max-w-5xl px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-wide mb-2">
            Discover Homes That Define
          </h1>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent mb-6">
            Modern Living
          </h2>

          <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Handpicked luxury properties crafted for comfort, elegance, and
            lifestyle excellence across Sri Lanka.
          </p>

          <div className="flex items-center justify-center gap-2 text-gray-300 text-sm md:text-base">
            <FaLocationDot className="text-sky-400" />
            <span>Prime Locations • Trusted Listings • Premium Quality</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
