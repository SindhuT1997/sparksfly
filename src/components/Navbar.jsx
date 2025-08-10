import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <nav className="bg-pink-500 hover:bg-pink-600 text-white fixed top-0 left-0 right-0 shadow-md z-50 px-8 md:px-20 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">SparksFly</h1>
     
      <ul className="flex space-x-6">
        <li><a href="#home" className="hover:text-pink-300">Home</a></li>
        <li><a href="#about" className="hover:text-pink-300">About</a></li>
        <li><a href="#services" className="hover:text-pink-300">Services</a></li>
        <li><a href="#clients" className="hover:text-pink-300">Clients</a></li>
        <li><a href="#contact" className="hover:text-pink-300">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
