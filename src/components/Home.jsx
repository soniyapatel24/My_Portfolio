import Nature from "../assets/download.png";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-16 py-32 relative"
    >
      {/* Optional Overlay for better readability */}
      <div className="absolute inset-0 bg-gray-700"></div>

      {/* Content Wrapper: keeps text and image closer */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Left Side – Text */}
        <div className="w-full md:w-auto space-y-6 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Hi, I'm <span className="text-yellow-400">Soniya Patel</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white max-w-md">
            A passionate Web Developer who loves building clean, responsive, and modern web applications.
          </p>

          <p className="text-white text-sm sm:text-base md:text-lg font-medium">
            I specialize in <span className="text-yellow-400">React, JavaScript, Tailwind CSS</span> and building interactive UIs.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-2">
            <a
              href="#projects"
              className="inline-block bg-yellow-400 text-gray-900 px-5 py-2.5 sm:px-6 sm:py-3 rounded font-semibold hover:bg-yellow-500 transition"
            >
              View My Work
            </a>
            <a
              href="#about"
              className="inline-block bg-red-500 text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded font-semibold hover:bg-red-600 transition"
            >
              About Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-6 text-white text-2xl">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right Side – Image */}
        <div className="w-full md:w-auto flex justify-center">
          <img
            src={Nature}
            alt="Nature background"
            className=" rounded-full w-64 sm:w-80 md:w-[350px] h-auto object-cover"
          />
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-black text-3xl animate-bounce"
      >
        &#8595;
      </a>
    </section>
  );
}
