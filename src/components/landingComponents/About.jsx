import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from './NavBar';

const About = () => {
  return (
    <>
      <NavBar />

      <section className="bg-gradient-to-br from-slate-50 to-slate-200 px-4 py-16 lg:min-h-[calc(100vh-96px)] lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div data-aos="fade-right" data-aos-duration="1000">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/img/About Quirex.png"
                alt="About Quirex - Your trusted real estate partner"
                className="h-full max-h-[420px] w-full object-cover"
              />
            </div>
          </div>

          <div data-aos="fade-left" data-aos-duration="1000">
            <h1 className="mb-5 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
              Your Trusted <span className="text-[#1e3a5f]">Real Estate</span> Partner
            </h1>
            <p className="mb-4 text-lg leading-8 text-slate-600">
              Welcome to <strong className="text-[#1e3a5f]">Quirex</strong>, where your property dreams become reality. We deliver real estate experiences tailored to your needs.
            </p>
            <p className="mb-8 leading-7 text-slate-500">
              With our passionate team of experts and innovative technology platform, we make property buying, selling, and renting seamless, transparent, and secure.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/ContactUs" className="rounded-full bg-[#1e3a5f] px-8 py-3 text-center font-semibold text-white shadow-sm transition hover:bg-[#0d1f3c]">
                Get In Touch
              </Link>
              <Link to="/property" className="rounded-full border border-[#1e3a5f] px-8 py-3 text-center font-semibold text-[#1e3a5f] transition hover:bg-[#1e3a5f] hover:text-white">
                View Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
