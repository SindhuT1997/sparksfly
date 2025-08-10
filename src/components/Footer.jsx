import React from 'react';
import { FaFacebookF, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white px-6 md:px-20 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand and Social Links */}
        <div>
          <h1 className="text-2xl font-bold text-pink-200 mb-2">SparksFly</h1>
          <p className="mb-4">
            Singapore-based cleaning company committed to providing top-notch cleaning solutions with a focus on environmental sustainability.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-pink-400 hover:text-pink-300"><FaFacebookF /></a>
            <a href="#" className="text-pink-400 hover:text-pink-300"><FaTwitter /></a>
            <a href="#" className="text-pink-400 hover:text-pink-300"><FaYoutube /></a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Our Services</a></li>
            <li><a href="#" className="hover:text-white">Our Team</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white">Kitchen Cleaning</a></li>
            <li><a href="#" className="hover:text-white">Office Cleaning</a></li>
            <li><a href="#" className="hover:text-white">Carpet Cleaning</a></li>
            <li><a href="#" className="hover:text-white">House Cleaning</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-300 mb-4">Our Support and Sales team is available 24/7 to answer your queries</p>
          <div className="flex items-start mb-2 text-gray-300">
            <FaMapMarkerAlt className="mr-2 mt-1 text-pink-400" />
            <span>123 Main St, Suite 500, New York, NY 10001</span>
          </div>
          <div className="flex items-center text-gray-300">
            <FaPhoneAlt className="mr-2 text-pink-400" />
            <span>+1 (333) 000-0000</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        © 2025 Singapore Cleaning Project. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
