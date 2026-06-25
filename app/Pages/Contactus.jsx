"use client";

import React from 'react';

const Contactus = () => {
  return (
    <section className="py-20 px-10 bg-black text-white relative z-10" id="contact">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Information */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in <span className="text-orange-500">Touch</span></h2>
          <p className="text-gray-400 mb-8 text-lg">
            We’d love to hear from you. Whether you have a question about our menu, reservations, or events, feel free to reach out.
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-orange-500 font-semibold">Address</h4>
              <p className="text-gray-300">123 Culinary Ave, Food City, PK</p>
            </div>
            <div>
              <h4 className="text-orange-500 font-semibold">Phone</h4>
              <p className="text-gray-300">+92 300 1234567</p>
            </div>
            <div>
              <h4 className="text-orange-500 font-semibold">Email</h4>
              <p className="text-gray-300">hello@restaurantname.com</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-6">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-black/50 border border-white/20 p-4 rounded-lg focus:outline-none focus:border-orange-500 transition"
              required
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-black/50 border border-white/20 p-4 rounded-lg focus:outline-none focus:border-orange-500 transition"
              required
            />
            <textarea 
              placeholder="Your Message" 
              rows="4"
              className="w-full bg-black/50 border border-white/20 p-4 rounded-lg focus:outline-none focus:border-orange-500 transition"
              required
            ></textarea>
            <button 
              type="submit"
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 font-bold rounded-lg transition-all duration-300 shadow-lg shadow-orange-900/20"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contactus;