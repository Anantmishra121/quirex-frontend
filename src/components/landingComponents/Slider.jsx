import React from 'react';
import Typewriter from 'typewriter-effect';
import heroBg from '../../assets/slider_bg.jpg';

const Slider = () => {
  return (
    <section
      className="flex min-h-[460px] items-center bg-cover bg-center px-4 py-20 sm:min-h-[560px] lg:min-h-[calc(100vh-96px)]"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center" data-aos="fade-right">
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            <Typewriter
              options={{
                strings: ['Find Your Dream Home'],
                autoStart: true,
                loop: true,
                wrapperClassName: 'typewriter-text'
              }}
            />
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-900 sm:text-base">
            Discover your dream property effortlessly with Quirex, your trusted real estate partner.
            Browse verified listings, explore virtual tours, and connect with top agents instantly.
            Smart search, secure deals, and a seamless experience in one place.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Slider;
