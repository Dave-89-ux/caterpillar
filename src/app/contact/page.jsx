"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      alert("Something went wrong");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ===== NAV SECTION ===== */}
      <nav className="bg-amber-700 py-16 sm:py-20 md:py-40 relative">
        <h1 className="text-white pl-5 sm:pl-10 text-3xl sm:text-5xl md:text-7xl font-bold">
          Contact
        </h1>

        <p className="text-white text-sm sm:text-xl md:text-2xl pl-5 sm:pl-10 mt-2">
          Tel: +44 7436 385838
        </p>

        <p className="text-white text-sm sm:text-xl md:text-2xl pl-5 sm:pl-10">
          Hotmail: AziangloIsaac@hotmail.com
        </p>

        <div className="pl-5 sm:pl-10 mt-5">
          <button className="border border-white px-4 py-2 rounded-md text-white cursor-pointer">
            <a href="contact">Get in Touch</a>
          </button>
        </div>
      </nav>

      {/* ===== WHITE BAR ===== */}
      <div className="w-full h-2 bg-white" />

      {/* ===== MAIN SECTION ===== */}
      <section className="bg-black text-white py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 items-center">
          
          {/* LEFT: CONTACT FORM */}
          <h1 id="contact">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 sm:space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full bg-[#1a1a1a] border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-md transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Submit Inquiry"}
            </button>

            <p className="text-xs text-gray-500">
              This site is protected by reCAPTCHA and the Google Privacy Policy
              and Terms of Service apply.
            </p>
          </form>
          </h1>

          {/* RIGHT: TEXT CONTENT */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Contact Our Expert Team
            </h2>

            <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-lg">
              Get in touch to learn more about our secondhand construction
              machinery in Changsha. Our professional team is ready to assist
              you with the best solutions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
