"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Ahmed",
    review: "The best Murg Channy I have ever tasted! The atmosphere and the 3D visual experience on the site made me want to visit immediately.",
    rating: "★★★★★"
  },
  {
    name: "Ali Khan",
    review: "Authentic flavors, great service, and a very modern website. Booking a table was seamless and the food was perfection.",
    rating: "★★★★★"
  },
  {
    name: "Fatima Noor",
    review: "A wonderful experience for the whole family. The Bonge Paye is absolutely legendary. Highly recommended!",
    rating: "★★★★★"
  }
];

const Testimonial = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Animate cards one by one as they appear
    gsap.fromTo(".testimonial-card", 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, y: 0, duration: 1, stagger: 0.3, ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-10 bg-black text-white relative z-10">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">What Our <span className="text-orange-500">Guests Say</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-orange-500 transition-all duration-300">
            <div className="text-orange-500 text-2xl mb-4">{t.rating}</div>
            <p className="text-gray-300 italic mb-6">"{t.review}"</p>
            <h4 className="font-bold text-lg">- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;