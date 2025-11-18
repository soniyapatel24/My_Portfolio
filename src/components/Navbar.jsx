import { useState } from "react";
import Logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        id="custom-navbar"
        className="bg-red-300 text-black fixed w-full top-0 z-50 shadow-md"
        role="navigation"
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-6 py-3 md:py-4">
          
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Logo"
              className="logo-img w-9 h-9 md:w-10 md:h-10 rounded-full object-cover bg-red-800"
            />
            <h1 className="logo-text text-lg md:text-xl font-bold">Soniya Patel</h1>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 text-base font-semibold">
            <li><a className="hover:text-yellow-400" href="#home">Home</a></li>
            <li><a className="hover:text-yellow-400" href="#about">About</a></li>
            <li><a className="hover:text-yellow-400" href="#skills">Skills</a></li>
            <li><a className="hover:text-yellow-400" href="#projects">Projects</a></li>
            <li><a className="hover:text-yellow-400" href="#contact">Contact</a></li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1"
          >
            <span className="hamburger text-2xl select-none">
              {menuOpen ? "✖" : "☰"}
            </span>
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu md:hidden transition-all duration-200 ease-out overflow-hidden bg-red-200 ${
            menuOpen ? "max-h-[500px] py-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-3 px-4">
            <li><a onClick={() => setMenuOpen(false)} href="#home" className="block py-2 text-center">Home</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#about" className="block py-2 text-center">About</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#skills" className="block py-2 text-center">Skills</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#projects" className="block py-2 text-center">Projects</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#contact" className="block py-2 text-center">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Styles */}
      <style>{`
        /* 1px extra navbar height */
        #custom-navbar {
          padding-top: 1px;
        }

        /* Mobile menu small width (right side only) */
        #custom-navbar .mobile-menu {
          width: 60%;
          margin-left: auto;
        }

        /* Adjust for 309px */
        @media (max-width: 309px) {
          #custom-navbar .logo-text { display: none !important; }
          #custom-navbar .logo-img { width: 32px !important; height: 32px !important; }
          #custom-navbar .hamburger { font-size: 18px !important; }
        }

        /* Adjust for extremely small screens 250px */
        @media (max-width: 250px) {
          #custom-navbar .logo-img { width: 28px !important; height: 28px !important; }
          #custom-navbar .hamburger { font-size: 16px !important; }
          #custom-navbar .mobile-menu { width: 70%; } /* Slightly bigger on ultra small phones */
        }
      `}</style>
    </>
  );
}
