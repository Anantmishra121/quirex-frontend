import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate, Link } from 'react-router-dom';
import myLogo from '../../assets/Nav_logo.png';
import Swal from 'sweetalert2';
import { FaBars, FaSignOutAlt, FaTimes } from 'react-icons/fa';

// Navigation component - adapts based on user type (admin/user/guest)
const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [useData, setUserData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  // Check user authentication status on component mount
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('userInfo'));
    setUserData(user);
  }, [location]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Handle user logout with confirmation
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUserData(null);
    navigate('/');
    Swal.fire({
      title: "Logged Out",
      text: "You have been logged out successfully.",
      icon: "success"
    });
  };

  const navLinks = useData?.userType === "admin"
    ? [
        { to: "/", label: "Home", end: true },
        { to: "/admin-list", label: "Properties" },
        { to: "/admin-sold", label: "Sold Properties" },
        { to: "/admin-user", label: "User Directory" },
        { to: "/admin-contact", label: "Query List" },
      ]
    : useData?.userType === "user"
      ? [
          { to: "/", label: "Home", end: true },
          { to: "/user-property", label: "Property List" },
          { to: "/services", label: "Our Services" },
          { to: "/about", label: "About Us" },
          { to: "/ContactUs", label: "Contact Us" },
        ]
      : [
          { to: "/", label: "Home", end: true },
          { to: "/property", label: "Properties" },
          { to: "/services", label: "Our Services" },
          { to: "/ContactUs", label: "Contact Us" },
          { to: "/about", label: "About Us" },
        ];

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-slate-100 hover:text-[#1e3a5f] ${
      isActive ? "bg-slate-100 text-[#1e3a5f]" : "text-slate-700"
    }`;

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4">
          <NavLink className="flex shrink-0 items-center" to="/">
            <img src={myLogo} alt="Quirex logo" className="h-auto w-24 object-contain sm:w-28 lg:w-32" />
          </NavLink>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          <div className="hidden flex-1 items-center justify-between gap-6 lg:flex">
            <div className="mx-auto flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
                  {link.label}
                </NavLink>
              ))}
            </div>
            <NavActions userType={useData?.userType} onLogout={handleLogout} />
          </div>
        </div>

        {isOpen && (
          <div className="border-t border-slate-100 py-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-4">
              <NavActions userType={useData?.userType} onLogout={handleLogout} isMobile />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const NavActions = ({ userType, onLogout, isMobile = false }) => {
  const wrapperClass = `flex ${isMobile ? "flex-col" : "items-center"} gap-2`;
  const outlineButton = "w-full rounded-full border border-[#1e3a5f] px-4 py-2 text-center text-sm font-semibold text-[#1e3a5f] transition hover:bg-[#1e3a5f] hover:text-white";
  const primaryButton = "w-full rounded-full bg-[#1e3a5f] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#0d1f3c]";

  if (userType === "admin") {
    return (
      <div className={wrapperClass}>
        <Link to="/admin-add" className={outlineButton}>Add Property</Link>
        <Link to="/admin-profile" className={outlineButton}>My Profile</Link>
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700" onClick={onLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    );
  }

  if (userType === "user") {
    return (
      <div className={wrapperClass}>
        <Link to="/user-bought" className={outlineButton}>Bought List</Link>
        <Link to="/user-profile" className={outlineButton}>My Profile</Link>
        <button type="button" className="flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700" onClick={onLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <Link to="/register" className={primaryButton}>Register</Link>
      <Link to="/login" className={outlineButton}>Login</Link>
    </div>
  );
};

export default NavBar;
