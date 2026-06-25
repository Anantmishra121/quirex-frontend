import React from 'react';
import { CiLocationOn } from "react-icons/ci";
import { LuPhoneCall } from "react-icons/lu";
import { BsEnvelope } from "react-icons/bs";
import { ImFacebook } from "react-icons/im";
import { IoLogoTwitter } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { BiLogoTelegram } from "react-icons/bi";
import myLogo from '../../assets/Footer_logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#0d1f3c] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <section>
          <img src={myLogo} className="mb-4 w-32" alt="Quirex logo" />
          <p className="mb-4 text-sm leading-6">
            Experience property hunting like never before with Quirex, your smart real estate companion.
          </p>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><CiLocationOn />Lucknow</p>
            <p className="flex items-center gap-2"><LuPhoneCall />+91 97XXXXXXXX</p>
            <p className="flex items-center gap-2"><BsEnvelope />Quirex@gmail.com</p>
          </div>
          <div className="mt-5 flex gap-4 text-lg">
            <a href="#" className="transition hover:text-white"><ImFacebook /></a>
            <a href="#" className="transition hover:text-white"><IoLogoTwitter /></a>
            <a href="#" className="transition hover:text-white"><FaLinkedin /></a>
            <a href="#" className="transition hover:text-white"><FaYoutube /></a>
          </div>
        </section>

        <FooterLinks title="Company" links={['About', 'Blog', 'All Products', 'Locations Map', 'FAQ', 'Contact us']} />
        <FooterLinks title="Services" links={['Order tracking', 'Wish List', 'Login', 'My account', 'Terms & Conditions', 'Promotional Offers']} />

        <section>
          <h3 className="mb-4 text-lg font-bold text-white">Newsletter</h3>
          <p className="mb-4 text-sm leading-6">Subscribe to our weekly newsletter and receive updates via email.</p>
          <div className="flex overflow-hidden rounded-lg">
            <input type="email" placeholder="Email*" className="min-w-0 flex-1 bg-white px-3 py-2 text-sm text-slate-900 outline-none" />
            <button className="bg-[#1e3a5f] px-4 text-white transition hover:bg-[#2e5090]" type="button"><BiLogoTelegram /></button>
          </div>
          <h3 className="mb-3 mt-5 text-base font-bold text-white">We Accept</h3>
          <img src="/img/payment-4.png" alt="payment methods" className="max-w-44" />
        </section>
      </div>

      <div className="bg-[#0a0f1a] px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-sm md:flex-row">
          <p>All Rights Reserved @ Anant Mishra {new Date().getFullYear()}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="text-white hover:underline">Terms & Conditions</a>
            <a href="#" className="text-white hover:underline">Claim</a>
            <a href="#" className="text-white hover:underline">Privacy & Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLinks = ({ title, links }) => (
  <section>
    <h3 className="mb-4 text-lg font-bold text-white">{title}</h3>
    <ul className="space-y-2 text-sm">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="transition hover:text-white hover:underline">{link}</a>
        </li>
      ))}
    </ul>
  </section>
);

export default Footer;
