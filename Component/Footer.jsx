import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 px-10 bg-black/80 backdrop-blur-md border-t border-white/10 text-white z-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        
        {/* Branding Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Restaurant<span className="text-orange-500">Name</span></h2>
          <p className="text-gray-400">
            Crafting unforgettable culinary memories. Join us for an authentic dining experience where tradition meets innovation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-orange-500">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer transition">Menu</li>
            <li className="hover:text-white cursor-pointer transition">Reservations</li>
            <li className="hover:text-white cursor-pointer transition">Gallery</li>
            <li className="hover:text-white cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Contact & Hours */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-orange-500">Visit Us</h3>
          <p className="text-gray-400">123 Culinary Ave, Food City</p>
          <p className="text-gray-400 mt-2">Open Daily: 12:00 PM - 11:00 PM</p>
          <div className="flex gap-4 mt-6">
            {/* You can add social media icons here */}
            <span className="cursor-pointer hover:text-orange-500 transition">Instagram</span>
            <span className="cursor-pointer hover:text-orange-500 transition">Facebook</span>
            <span className="cursor-pointer hover:text-orange-500 transition">Twitter</span>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 pt-8 border-t border-white/10 text-gray-500 text-sm">
        © {new Date().getFullYear()} RestaurantName. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;