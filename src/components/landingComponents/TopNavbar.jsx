import React from 'react';
import { FaDribbble, FaInstagram, FaRegEnvelope, FaTwitter } from "react-icons/fa";
import { FaLocationDot, FaFacebookF } from "react-icons/fa6";

// Top navigation bar component - displays contact info and social media links
const TopNavbar = () => {
  return (
    <div className="bg-[#0d1f3c] px-4 py-2 text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
          <div className="flex items-center gap-2">
            <FaRegEnvelope className="text-[#f39c12]" />
            <span>Quirex@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <FaLocationDot className="text-[#f39c12]" />
            <span>Lucknow, Uttar Pradesh</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#f39c12]">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#f39c12]">
            <FaTwitter />
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#f39c12]">
            <FaInstagram />
          </a>
          <a href="#" className="transition hover:text-[#f39c12]">
            <FaDribbble />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
