import Mypic from "../assets/professional.png";
import { FaReact, FaJs, FaCss3Alt, FaGithub, FaLinkedin } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen px-6 py-20 flex flex-col items-center relative bg-gray-100"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-800 backdrop-blur-sm"></div>

      {/* Main Heading */}
      <div className="relative z-10 text-center mb-6 mt-12">
        <h2 className="text-5xl font-bold text-blue-700">About Me</h2>
      </div>

      {/* Intro Paragraph */}
      <div className="relative z-10 max-w-6xl text-center mb-10">
        <p className="text-white text-xl md:text-2xl lg:text-3xl font-semibold">
          🌟 Passionate Web Developer Crafting Interactive and Responsive Web Experiences.
        </p>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 max-w-6xl w-full">
        
        {/* Left Side – Image */}
        <div className="w-1/3 flex justify-center">
          <img
            src={Mypic}
            alt="Soniya Patel"
            className="w-full max-w-[450px] h-auto rounded-lg shadow-2xl object-cover"
          />
        </div>

        {/* Right Side – Text */}
        <div className="w-3/4 space-y-6 text-left">
           <p className="text-white lg:text-2xl leading-relaxed font-bold font-mono">
    Greetings! 🌟 I am a programming student at Navgurukul Jashpur Campus with a strong passion for web development. Building projects and creating interactive, user-friendly frontend applications has become more than just a course for me—it’s a true hobby. I love learning new technologies and applying them to bring ideas to life on the web.
  </p>

          {/* Skills Icons */}
          <div className="flex gap-6 text-3xl text-blue-600 mt-4">
            <FaReact title="React" />
            <FaJs title="JavaScript" />
            <FaCss3Alt title="CSS3" />
          </div>


          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1esvmH2ocogazep4tTuOjo4BFcCgSQtk8/view?usp=sharing"
             target="_blank"
             rel="noopener noreferrer"
            className="mt-6 inline-block bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition"
          >
            Download Resume
          </a>

        </div>
      </div>
    </section>
  );
}
