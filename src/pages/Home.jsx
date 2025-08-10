import React from 'react';
import HeroImage from '../assets/cleaning.png'; // Place your cleaner image here

const Home = () => {
  return (
    <section className="min-h-screen bg-white flex flex-col lg:flex-row items-center justify-between px-8 md:px-20 pt-24 pb-12">
      {/* Left Text Content */}
      <div className="lg:w-1/2 mb-12 lg:mb-0">
        <p className="text-pink-600 font-medium uppercase tracking-wide mb-2">
          🧼 SparksFly - Cleaning Services
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Cleaning Services <br /> For All Your Needs
        </h1>
        <p className="text-gray-600 mb-6">
          Faucibus commodo a aenean et sit quisque ipsum. Consequat eu id ut dolor felis quis.
          Sagittis a sapien pulvinar etiam senectus adipiscing tempor diam tellus.
        </p>
        <div className="flex gap-4">
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-full shadow-md">
            Get Started
          </button>
          <button className="text-pink-600 font-semibold hover:underline">
            How It Works?
          </button>
        </div>
      </div>

      {/* Right Image and Stats */}
      <div className="lg:w-1/2 relative flex flex-col items-center">
        <div className="relative z-10">
          <img src={HeroImage} alt="Cleaner" className="w-full max-w-sm rounded-lg" />
        </div>
        <div className="absolute top-0 right-0 w-60 h-60 bg-pink-100 rounded-full -z-10"></div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
            <p className="text-gray-600 text-sm">Homes Cleaned</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">126+</h3>
            <p className="text-gray-600 text-sm">Professional Tools</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">99%</h3>
            <p className="text-gray-600 text-sm">Satisfied Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
