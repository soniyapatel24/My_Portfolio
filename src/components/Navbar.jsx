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
            {/* hide on very small screens via CSS below */}
            <h1 className="logo-text text-lg md:text-xl font-bold">Soniya Patel</h1>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 text-base font-semibold">
            <li><a className="nav-link hover:text-yellow-400" href="#home">Home</a></li>
            <li><a className="nav-link hover:text-yellow-400" href="#about">About</a></li>
            <li><a className="nav-link hover:text-yellow-400" href="#skills">Skills</a></li>
            <li><a className="nav-link hover:text-yellow-400" href="#projects">Projects</a></li>
            <li><a className="nav-link hover:text-yellow-400" href="#contact">Contact</a></li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-1"
          >
            <span className="hamburger text-2xl md:text-3xl select-none">
              {menuOpen ? "✖" : "☰"}
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-200 ease-out overflow-hidden bg-red-200 ${
            menuOpen ? "max-h-[600px] py-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-3 px-4">
            <li>
              <a
                onClick={() => setMenuOpen(false)}
                href="#home"
                className="block nav-link-mobile py-2 rounded text-center"
              >
                Home
              </a>
            </li>
            <li>
              <a
                onClick={() => setMenuOpen(false)}
                href="#about"
                className="block nav-link-mobile py-2 rounded text-center"
              >
                About
              </a>
            </li>
            <li>
              <a
                onClick={() => setMenuOpen(false)}
                href="#skills"
                className="block nav-link-mobile py-2 rounded text-center"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                onClick={() => setMenuOpen(false)}
                href="#projects"
                className="block nav-link-mobile py-2 rounded text-center"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                onClick={() => setMenuOpen(false)}
                href="#contact"
                className="block nav-link-mobile py-2 rounded text-center"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Inline styles to handle ultra small screens (309px and 250px) */}
      <style>{`
        /* container top spacing so page content isn't hidden behind fixed navbar */
        body { padding-top: 64px; }
        @media (min-width: 768px) {
          body { padding-top: 80px; }
        }

        /* Small screens adjustments */
        @media (max-width: 480px) {
          #custom-navbar { font-size: 14px; }
        }

        /* Target devices around 309px width and smaller */
        @media (max-width: 309px) {
          /* hide full name to save horizontal space */
          #custom-navbar .logo-text {
            display: none !important;
          }

          /* make logo smaller */
          #custom-navbar .logo-img {
            width: 32px !important;
            height: 32px !important;
          }

          /* hamburger smaller */
          #custom-navbar .hamburger {
            font-size: 18px !important;
          }

          /* mobile menu link sizing */
          #custom-navbar .nav-link-mobile {
            font-size: 12px !important;
            padding: 8px 6px !important;
          }

          /* reduce padding of nav */
          #custom-navbar > div:first-child {
            padding-left: 8px !important;
            padding-right: 8px !important;
          }
        }

        /* Really tiny screens (<= 250px) */
        @media (max-width: 250px) {
          /* ensure touch targets remain tappable */
          #custom-navbar .nav-link-mobile {
            font-size: 11px !important;
            padding: 7px 6px !important;
          }

          /* shrink logo slightly more */
          #custom-navbar .logo-img {
            width: 28px !important;
            height: 28px !important;
          }

          /* hamburger smallest */
          #custom-navbar .hamburger {
            font-size: 16px !important;
            line-height: 1 !important;
          }

          /* reduce top padding applied to body so mobile view isn't too spaced */
          body { padding-top: 58px; }
        }
      `}</style>
    </>
  );
}
