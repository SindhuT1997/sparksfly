import React from 'react';
import cleanerImage from '../assets/services-cleaner.png'; // use an image of two cleaners here
import { FaBroom, FaHome, FaCouch, FaUtensils, FaCheckCircle } from 'react-icons/fa';

const Services = () => {
  return (
    <div className="pt-24 bg-white">
      {/* Top Services Section */}
      <section className="px-6 md:px-20 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-pink-600 font-medium uppercase tracking-widest mb-2">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Services We Provide</h2>
            <p className="text-gray-500 mt-2">Faucibus commodo a aenean et sit quisque ipsum. Sagittis a sapien pulvinar etiam.</p>
          </div>
          <button className="bg-pink-100 text-pink-600 font-medium px-4 py-2 rounded-full hover:bg-pink-200 hidden md:block">
            All Services
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <FaBroom />, title: 'Office Cleaning' },
            { icon: <FaHome />, title: 'House Cleaning' },
            { icon: <FaCouch />, title: 'Carpet Cleaning' },
            { icon: <FaUtensils />, title: 'Kitchen Cleaning' },
          ].map((service, i) => (
            <div key={i} className="bg-pink-50 p-6 rounded-xl hover:shadow-lg transition">
              <div className="text-pink-600 text-4xl mb-4">{service.icon}</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800">{service.title}</h3>
              <p className="text-sm text-gray-500">
                Ut quis euismod at vivamus nunc duis. Tempus leo id phasellus at tellus non orci consectetur.
              </p>
              <button className="text-pink-600 font-medium mt-4 hover:underline">Learn More</button>
            </div>
          ))}
        </div>
      </section>

      {/* Lower Description Section */}
      <section className="bg-purple-50 px-6 md:px-20 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img src={cleanerImage} alt="Cleaners" className="rounded-lg max-w-full" />

          <div>
            <p className="text-pink-600 font-medium uppercase tracking-widest mb-2">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Providing Friendly, Reliable <br /> Cleaning Services
            </h2>
            <p className="text-gray-600 mb-6">Serving <span className="text-pink-600 font-bold">4,000+</span> properties every month.</p>

            <ul className="space-y-4">
              {[
                {
                  title: 'High-Quality Cleaning Services',
                  desc: 'Sem dictum at viverra nibh odio egestas nunc augue sed.',
                },
                {
                  title: 'Trained and Professional Staff',
                  desc: 'Et etiam purus et molestie scelerisque.',
                },
                {
                  title: 'Exceptional Customer Service',
                  desc: 'Vel tempus at et molestie scelerisque.',
                },
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <FaCheckCircle className="text-pink-600 mt-1 text-lg" />
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
