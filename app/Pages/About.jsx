"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Reveal animation when the user scrolls to this section
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="min-h-screen flex flex-col justify-center items-center px-10 py-20 bg-black text-white relative z-10"
    >
      <div ref={textRef} className="max-w-4xl text-center">
        <h2 className="text-5xl md:text-7xl font-bold mb-8">
          Our <span className="text-orange-500">Story</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-10">
          Founded with a passion for authenticity, we bring the rich flavors of traditional cuisine to the modern table. 
          Every dish we serve is a testament to our heritage, crafted with fresh, hand-picked ingredients and 
          generations of culinary expertise.
        </p>
        
        {/* Decorative Divider */}
        <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Fresh Ingredients", desc: "Sourced daily from local farms." },
            { title: "Expert Chefs", desc: "Mastering the art of traditional spice." },
            { title: "Elegant Ambiance", desc: "Where comfort meets luxury." }
          ].map((feature, index) => (
            <div key={index} className="p-6 border border-white/10 rounded-lg hover:border-orange-500 transition-colors">
              <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;