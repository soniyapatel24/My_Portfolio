import calculator from "../assets/Calc.png";
import bookApp from "../assets/BookApp.png";
import birthdayApp from "../assets/birthdayApp.png";

export default function Projects() {
  const projects = [
    {
      title: "Calculator App",
      image: calculator,
      liveLink: "https://calculator-app-six-brown.vercel.app/",
      codeLink: "https://github.com/soniyapatel24/Calculator_App.git",
    },
    {
      title: "Book Library System",
      image: bookApp,
      liveLink: "https://bookmanagement-chi.vercel.app/",
      codeLink: "https://github.com/soniyapatel24/Book_Recipe_2.0.git",
    },
    {
      title: "Birthday App",
      image: birthdayApp,
      liveLink: "https://birthday-project-tz4w.vercel.app/",
      codeLink: "https://github.com/soniyapatel24/Birthday_Project.git",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-white dark:bg-gray-700 px-6 py-16"
    >
      {/* Main Heading */}
      <h2 className="text-6xl mt-12 font-bold text-center text-gray-900 dark:text-white mb-4">
        Projects
      </h2>

      {/* Short Description */}
      <p className="text-center mt-7 text-gray-600 dark:text-gray-200 mb-12 text-2xl font-bold">
        🌟 Some of my recent projects built using React and modern web technologies.
      </p>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 mt-15 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden text-center transform transition hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />

            {/* Project Title */}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-4 mb-3">
              {project.title}
            </h3>

            {/* Links */}
            <div className="flex justify-center gap-6 pb-6">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                Live
              </a>
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 font-medium hover:underline"
              >
                Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
