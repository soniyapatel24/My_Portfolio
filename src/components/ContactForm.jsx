import { useState } from "react";
// import emailjs from "emailjs-com";
import emailjs from "emailjs-com";


export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_dwyjrro",      // replace with your EmailJS Service ID
        "template_ri4ewfi",     // your Template ID
        form,
        "jELWUy-Hneq856tDz"       // replace with your EmailJS Public Key
      )
      .then(
        () => {
          alert(`✅ Thanks, ${form.name}! Your message has been sent.`);
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Email send failed:", error);
          alert("❌ Failed to send message. Try again later.");
        }
      );
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto flex flex-col space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 rounded w-full"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 rounded w-full"
        required
      />
      <textarea
        name="message"
        placeholder="Your Message"
        value={form.message}
        onChange={handleChange}
        className="border p-2 rounded w-full h-32"
        required
      ></textarea>
      <button
        type="submit"
        className="bg-yellow-400 text-gray-900 font-semibold py-2 rounded hover:bg-yellow-500 transition"
      >
        Send Message
      </button>
    </form>
  );
}
