import React from "react";
import HeroImg from '../assets/Hero_Img.jpeg'
import HeroImg2 from "../assets/Hero_Img2.jpeg"
const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${HeroImg})`
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6 md:px-12 text-white">
        
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Train Smarter. 
          Lift Stronger. <br />Track Everything.
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl">
          Stop guessing your progress. Use structured powerlifting sheets designed to help you build real strength with data.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Get Started
          </button>

          <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;