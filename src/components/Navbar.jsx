import React from 'react';
import { FaMapMarkerAlt, FaStar, FaSearch, FaUser } from 'react-icons/fa';
import img from '../assets/LL.png'; // Replace with your actual logo

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center text-[20px]">
      
      {/* Left Navigation Links */}
      <ul className="flex gap-6 font-medium">
        <li className="hover:text-gray-300 cursor-pointer">Models</li>
        <li className="hover:text-gray-300 cursor-pointer">Buy</li>
        <li className="hover:text-gray-300 cursor-pointer">Services</li>
        <li className="hover:text-gray-300 cursor-pointer">Brand</li>
      </ul>

      {/* Center Logo */}
      <div>
        <img src={img} alt="Mercedes-Benz Logo" className="h-12 rounded-md" />
      </div>

      {/* Right Icons and Login */}
      <ul className="flex items-center gap-7 ">
        <li className="text-gray-400 cursor-pointer">Provider/..</li>
        <li>
          <button className="hover:text-gray-300" aria-label="Search">
            <FaSearch className="text-lg" />
          </button>
        </li>
        <li>
          <button className="hover:text-gray-300" aria-label="Favorites">
            <FaStar className="text-lg" />
          </button>
        </li>
        <li>
          <button className="hover:text-gray-300" aria-label="Location">
            <FaMapMarkerAlt className="text-lg" />
          </button>
        </li>
        <li>
          <button className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-full hover:text-gray-300" aria-label="Login">
            <FaUser />
            <span>Login</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;