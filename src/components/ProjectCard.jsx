export default function ProjectCard({ title, description, techStack, liveLink, repoLink }) {
  return (
    <div className="border rounded-lg p-6 shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl transition duration-300">
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-700 dark:text-gray-300 mb-2">{description}</p>
      <p className="text-sm text-gray-500 mb-3">Tech: {techStack}</p>
      <div className="flex space-x-4">
        <a href={liveLink} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">Live</a>
        <a href={repoLink} target="_blank" rel="noreferrer" className="text-green-500 hover:underline">Code</a>
      </div>
    </div>
  );
}
