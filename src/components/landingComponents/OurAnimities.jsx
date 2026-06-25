import React from 'react';
import { IoCarOutline, IoLibraryOutline } from "react-icons/io5";
import { LiaSwimmingPoolSolid, LiaBedSolid } from "react-icons/lia";
import { BsShieldCheck } from "react-icons/bs";
import { GiStethoscope, GiJapaneseBridge } from "react-icons/gi";
import { TbHomeShield } from "react-icons/tb";

const amenities = [
  { icon: <IoCarOutline />, label: 'Parking Space' },
  { icon: <LiaSwimmingPoolSolid />, label: 'Swimming Pool' },
  { icon: <BsShieldCheck />, label: 'Private Security' },
  { icon: <GiStethoscope />, label: 'Medical Center' },
  { icon: <IoLibraryOutline />, label: 'Library Area' },
  { icon: <LiaBedSolid />, label: 'King Size Beds' },
  { icon: <TbHomeShield />, label: 'Smart Homes' },
  { icon: <GiJapaneseBridge />, label: 'Garden Bridge' },
];

const OurAnimities = () => {
  return (
    <section className="bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[#1e3a5f]">On-Site Facilities</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((item) => (
            <article
              className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              key={item.label}
              data-aos="zoom-in"
              data-aos-duration="800"
            >
              <div className="mb-4 text-5xl text-[#1e3a5f]">{item.icon}</div>
              <h3 className="text-base font-bold text-slate-900">{item.label}</h3>
              <button className="mt-4 rounded-full bg-slate-100 px-4 py-1.5 font-bold text-slate-700 transition hover:bg-[#1e3a5f] hover:text-white" type="button">
                &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurAnimities;
