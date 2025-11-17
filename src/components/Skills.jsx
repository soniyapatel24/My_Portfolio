import Pic from "../assets/bgc.png";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaLaptopCode } from "react-icons/fa";

export default function Skills() {
  const skills = [
    { skillName: "HTML", icon: <FaHtml5 className="text-orange-500 w-6 h-6" /> },
    { skillName: "CSS", icon: <FaCss3Alt className="text-blue-500 w-6 h-6" /> },
    { skillName: "JavaScript", icon: <FaJsSquare className="text-yellow-400 w-6 h-6" /> },
    { skillName: "React", icon: <FaReact className="text-blue-400 w-6 h-6" /> },
    { skillName: "Tailwind CSS", icon: <FaLaptopCode className="text-teal-500 w-6 h-6" /> },
    { skillName: "Node.js", icon: <FaNodeJs className="text-green-500 w-6 h-6" /> },
    { skillName: "Learning Continues", icon: <FaLaptopCode className="text-gray-500 w-10 h-10" /> },
    { skillName: "DSA", icon: <FaLaptopCode className="text-purple-500 w-6 h-6" /> },
  ];

  return (
    <section id="skills" className="min-h-screen bg-gray-100 dark:bg-gray-900 px-6 py-16 flex flex-col">
      {/* Heading & Description */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-2 mt-15">My Skills</h2>
        <p className="text-gray-700 dark:text-gray-300 text-2xl font-bold mt-9">
          🌟 Skills in web development, design, and problem-solving.
        </p>
      </div>

      {/* Two-column Layout */}
      <div className="flex flex-col md:flex-row items-start justify-center gap-8 ">
        {/* Left Side Image */}
        <div className="md:w-1/3 flex justify-end pr-4 ">
          <img
            src={Pic}
            alt="Developer"
            className="w-full max-w-xl h-auto object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Right Side Skills Cards */}
        <div className="md:w-1/3 flex flex-col justify-start pl-4 mt-17">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white dark:bg-gray-800 py-4 px-4 w-40 h-24 rounded-lg shadow hover:scale-105 transition-transform"
              >
                {skill.icon}
                <span className="text-gray-900 dark:text-white font-bold text-base">{skill.skillName}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

