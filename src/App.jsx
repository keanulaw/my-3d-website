import React from "react";
import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";
import "./App.css";
import "./index.css";

function App() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200">
      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold">My3DWebsite</h1>
        <nav className="flex gap-6 text-lg">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
        </nav>
      </header>
      {/* Hero Section with Spline */}
      <div className="relative h-screen overflow-hidden flex items-center">
        {/* 3D Background */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Spline
            scene="https://prod.spline.design/zv8aKEzvribaAmv2/scene.splinecode"
            style={{ background: "transparent", pointerEvents: "none" }} 
          />
        </motion.div>

        {/* Text Content */}
        <div className="relative z-10 p-10 md:p-20 max-w-xl">
          <motion.h1
            className="text-6xl md:text-7xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Elevate Your Experience
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-2xl text-gray-300 max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Immerse yourself in a new dimension of design with our interactive
            3D experience powered by Spline. Built for modern creators and
            innovators like you.
          </motion.p>

          <motion.div
            className="mt-10 flex gap-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <button className="px-8 py-4 text-lg font-semibold rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-xl hover:scale-105 hover:shadow-indigo-500/40 transition-all duration-300">
              Get Started
            </button>
            <button className="px-8 py-4 text-lg font-semibold rounded-2xl border border-gray-600 text-gray-300 hover:bg-gray-800/50 hover:text-white transition-all duration-300">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>

      {/* Extra Scrollable Content */}
      <div className="space-y-40 py-20">
        <motion.section
          className="px-10 md:px-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-indigo-400 mb-6">
            Why Choose Us?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl">
            We merge creativity with technology to build immersive digital
            experiences. Our 3D-driven approach pushes the boundaries of modern
            design and interaction.
          </p>
        </motion.section>

        {/* Section 2 - Features */}
        <motion.section
          className="px-10 md:px-20 grid md:grid-cols-3 gap-10"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          {[
            { title: "Immersive Design", desc: "Engage users with dynamic 3D environments." },
            { title: "Modern Technology", desc: "Built using cutting-edge frameworks & tools." },
            { title: "Seamless Integration", desc: "Easily fits into your existing projects." },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gray-800/40 border border-gray-700 hover:bg-gray-800/70 transition-all"
            >
              <h3 className="text-2xl font-semibold text-purple-400">{feature.title}</h3>
              <p className="mt-3 text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </motion.section>

        {/* Section 3 - Call to Action */}
        <motion.section
          className="px-10 md:px-20 text-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-pink-400 mb-6">
            Ready to Start Your Journey?
          </h2>
          <button className="px-10 py-5 text-lg font-semibold rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg hover:scale-105 hover:shadow-pink-500/40 transition-all duration-300">
            Join Now
          </button>
        </motion.section>
      </div>
      {/* FOOTER */}
      <footer className="bg-black/50 backdrop-blur-md py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} My3DWebsite. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
