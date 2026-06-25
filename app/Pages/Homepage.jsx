"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

const Homepage = () => {
  const heroRef = useRef(null);

  const slides = [
    {
      image: "/images/hero1.jpg",
      title: "Ahmad Murgh Chanay & Bong Paye",
      subtitle: "Authentic Taste • Traditional Recipes • Premium Experience",
    },
    {
      image: "/images/hero2.jpg",
      title: "Freshly Cooked Every Morning",
      subtitle: "Rich Flavors That Keep Customers Coming Back",
    },
    {
      image: "/images/hero3.jpg",
      title: "A Breakfast Worth Remembering",
      subtitle: "Reserve Your Table Today",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    gsap.fromTo(
      ".hero-content",
      {
        opacity: 0,
        y: 60,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  }, [currentSlide]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src={slides[currentSlide].image}
        alt="Restaurant Food"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-6">
        <div className="hero-content max-w-5xl">
          <p className="text-orange-500 font-semibold tracking-[4px] uppercase mb-4">
            Welcome To
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            {slides[currentSlide].title}
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-200">
            {slides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href="#contact"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 rounded-full font-bold transition"
            >
              Reserve Table
            </a>

            <a
              href="#about"
              className="px-8 py-4 border border-white hover:bg-white hover:text-black rounded-full font-bold transition"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition ${
              currentSlide === index
                ? "bg-orange-500"
                : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Homepage;