import React from 'react';
import Header from '@/Component/Header';
import Homepage from '@/app/Pages/Homepage';
import About from '@/app/Pages/About';
import Testimonial from '@/app/Pages/Testimonial';
import Contactus from '@/app/Pages/Contactus';
import Footer from '@/component/Footer';

export default function Page() {
  return (
    <div className="bg-black min-h-screen text-white">
      {/* Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main>
        {/* Hero / Slider Section */}
        <section id="home">
          <Homepage />
        </section>

        {/* Story Section */}
        <section id="about">
          <About />
        </section>

        {/* Social Proof */}
        <section id="testimonials">
          <Testimonial />
        </section>

        {/* Contact/Reservation */}
        <section id="contact">
          <Contactus />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}