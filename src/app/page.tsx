"use client";
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 bg-black bg-opacity-50 sticky top-0 z-50 rounded-b-3xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-400">AI Universe</h1>
        <nav className="space-x-6 text-lg font-medium">
          <a href="#features" className="hover:text-green-400">Features</a>
          <a href="#tools" className="hover:text-green-400">Tools</a>
          <a href="#pricing" className="hover:text-green-400">Pricing</a>
          <a href="#community" className="hover:text-green-400">Community</a>
          <a href="#contact" className="hover:text-green-400">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 text-transparent bg-clip-text">
          Welcome to the Future of AI
        </h2>
        <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
          Experience an all-in-one AI assistant for productivity, coding, design, and creativity.
        </p>
        <button className="mt-8 px-8 py-3 bg-green-500 hover:bg-green-600 rounded-full font-semibold text-black">
          Try Free Demo
        </button>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-10 bg-gray-900 rounded-t-3xl">
        <h3 className="text-4xl font-bold text-center mb-14 text-green-400">Key Features</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            "Natural Language Chat",
            "Code Generation",
            "Image Description",
            "Translation & Summarization",
            "Smart Search",
            "Voice Interaction"
          ].map((feature, i) => (
            <div key={i} className="p-6 bg-black rounded-2xl shadow-lg hover:shadow-green-500/30 transition">
              <h4 className="text-xl font-semibold mb-3 text-cyan-400">{feature}</h4>
              <p className="text-gray-400">Explore AI-powered {feature.toLowerCase()} at lightning speed.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="py-20 px-10">
        <h3 className="text-4xl font-bold text-center mb-14 text-green-400">AI Tools</h3>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-6 bg-black rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold text-cyan-400">AI Writer</h4>
            <p className="text-gray-400 mt-3">Create blogs, essays, and creative content instantly.</p>
          </div>
          <div className="p-6 bg-black rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold text-cyan-400">Code Helper</h4>
            <p className="text-gray-400 mt-3">Generate, debug, and explain code in multiple languages.</p>
          </div>
          <div className="p-6 bg-black rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold text-cyan-400">AI Designer</h4>
            <p className="text-gray-400 mt-3">Get UI/UX ideas and wireframes from text prompts.</p>
          </div>
          <div className="p-6 bg-black rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold text-cyan-400">Learning Assistant</h4>
            <p className="text-gray-400 mt-3">Personalized tutoring in math, science, and languages.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-10 bg-gray-900 rounded-3xl">
        <h3 className="text-4xl font-bold text-center mb-14 text-green-400">Pricing Plans</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { plan: "Free", price: "$0", features: ["Basic Chat", "Limited Tools"] },
            { plan: "Pro", price: "$15/mo", features: ["All Tools", "Faster Responses", "Priority Support"] },
            { plan: "Enterprise", price: "$49/mo", features: ["Team Access", "Custom AI Models", "24/7 Support"] }
          ].map((pkg, i) => (
            <div key={i} className="p-6 bg-black rounded-2xl shadow-lg hover:shadow-green-500/30 transition">
              <h4 className="text-2xl font-semibold text-cyan-400">{pkg.plan}</h4>
              <p className="text-3xl font-bold mt-4">{pkg.price}</p>
              <ul className="mt-4 space-y-2 text-gray-400">
                {pkg.features.map((f, j) => (
                  <li key={j}>✔ {f}</li>
                ))}
              </ul>
              <button className="mt-6 px-6 py-2 bg-green-500 hover:bg-green-600 rounded-full font-semibold text-black">
                Choose {pkg.plan}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section id="community" className="py-20 px-10">
        <h3 className="text-4xl font-bold text-center mb-14 text-green-400">Join Our Community</h3>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-8">
          Be part of our global AI enthusiasts and innovators community. Share, learn, and grow together.
        </p>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-l-full text-black w-80"
          />
          <button className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-r-full font-semibold text-black">
            Subscribe
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-10 bg-gray-900 rounded-t-3xl">
        <h3 className="text-4xl font-bold text-center mb-14 text-green-400">Contact Us</h3>
        <form className="max-w-2xl mx-auto space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-lg text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded-lg text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full px-4 py-3 rounded-lg text-black"
          ></textarea>
          <button className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-full font-semibold text-black">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 mt-10 bg-black bg-opacity-70 rounded-t-3xl">
        <p className="text-gray-400">© 2025 AI Universe. All rights reserved.</p>
      </footer>
    </div>
  );
}
