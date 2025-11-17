import Thispic from "../assets/contact.png";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-100 dark:bg-gray-900 px-6 py-16"
    >
      {/* Heading */}
      <h2 className="text-5xl font-bold mb-2 mt-15 text-center text-gray-900 dark:text-white">
        Contact Me
      </h2>

      {/* Description */}
      <p className="text-center text-gray-700 dark:text-gray-300 mb-12 mt-12 text-2xl font-bold">
        📬 Have a project or idea? Let's get in touch!
      </p>

      {/* Two-column layout */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Left Side – Image */}
       <div className="md:w-1/3 flex justify-center">
  <img
    src={Thispic}
    alt="Contact Illustration"
    className="w-[500px] h-[500px] sm:w-[500px] sm:h-[500px] object-contain rounded-2xl shadow-xl"
  />
</div>

        {/* Right Side – Contact Form */}
       <div className="md:w-1/2 w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-12 transition-transform hover:scale-[1.03]">
  <ContactForm />
</div>
      </div>

      {/* Social Links */}
      <div className="mt-10 text-center space-x-6">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="text-blue-500 hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/feed/"
          target="_blank"
          rel="noreferrer"
          className="text-blue-700 hover:underline"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
