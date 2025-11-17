import Logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="bg-red-300 text-black px-6 py-4 fixed w-full top-0 z-50 shadow-md font-bold text-lg">
      <div className="flex justify-between items-center">
        {/* Logo and Name */}
        <div className="flex items-center space-x-3">
          <img
            src={Logo}
            alt="Logo"
            className="bg-red-800 w-10 h-10 rounded-full object-cover"
          />
          <h1 className="text-xl font-bold">Soniya Patel</h1>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-12">
          <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-400">About</a></li>
          <li><a href="#skills" className="hover:text-yellow-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-yellow-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
