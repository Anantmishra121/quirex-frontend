import React from 'react';
import CountUp from 'react-countup';

const stats = [
  { image: '/img/c11.png', color: 'text-[#1e3a5f]', end: 560, suffix: '+', label: 'Total Area Sq' },
  { image: '/img/c2.png', color: 'text-[#27ae60]', end: 197, suffix: 'K+', label: 'Apartments Sold' },
  { image: '/img/c3.png', color: 'text-[#e74c3c]', end: 268, suffix: '+', label: 'Total Constructions' },
  { image: '/img/c4.png', color: 'text-[#f39c12]', end: 340, suffix: '+', label: 'Apartio Rooms' },
];

const Counter = () => {
  return (
    <section className="bg-gradient-to-r from-slate-50 to-[#f5f7ff] px-4 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-2xl bg-white p-5 shadow-sm">
            <img src={stat.image} className="mx-auto mb-3 h-12 w-12 object-contain" alt={stat.label} />
            <p className={`mb-1 text-3xl font-bold ${stat.color}`}>
              <CountUp start={0} duration={2} end={stat.end} />{stat.suffix}
            </p>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Counter;
