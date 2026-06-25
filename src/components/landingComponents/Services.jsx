import React from "react";
import NavBar from "./NavBar";
import { useLocation } from "react-router-dom";
import {
  FaHome,
  FaKey,
  FaBuilding,
  FaStore,
  FaGavel,
  FaCouch
} from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: "Buy a home",
    description: "Explore verified homes across cities with budget-fit options."
  },
  {
    icon: <FaKey />,
    title: "Rent a home",
    description: "Find rental properties that match your needs instantly and securely."
  },
  {
    icon: <FaBuilding />,
    title: "Sell a home",
    description: "List your home with expert support and attract verified buyers fast."
  },
  {
    icon: <FaStore />,
    title: "Commercial Property",
    description: "Invest in office spaces, retail units, and commercial lands seamlessly."
  },
  {
    icon: <FaGavel />,
    title: "Property Legal Help",
    description: "Get assistance on title checks, documentation, and legal clearances."
  },
  {
    icon: <FaCouch />,
    title: "Interior Design",
    description: "Style your home with modern, budget-friendly interior design services."
  }
];

const Services = () => {
  const location = useLocation();

  return (
    <>
      {location?.pathname !== "/" && <NavBar />}
      <section className="bg-gradient-to-r from-slate-50 to-[#f5f7ff] px-4 py-16 text-slate-900">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-[#1e3a5f]">Our Main Focus</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ecf0f1] text-3xl text-[#1e3a5f]">
                  {service.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold">{service.title}</h3>
                <p className="text-sm leading-6 text-slate-500">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
