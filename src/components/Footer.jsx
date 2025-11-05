import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left Section */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-lg font-semibold text-white">Grab-Cart</h2>
          <p className="text-sm">Your one-stop shop for Mobiles, Laptops & Tablets</p>
        </div>


        {/* Right Section - Social Media */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">
            <i className="fab fa-facebook"></i> {/* Font Awesome Icon */}
          </a>
          <a href="#" className="hover:text-white">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="hover:text-white">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 mt-4 border-t border-gray-700 pt-3">
        © {new Date().getFullYear()} Grab-Cart. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
