import { personalData } from "../data/personalData";
import SocialLinks from "../components/SocialLinks";

import profileImage from "../assets/images/profile-img.png";
import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";
import { motion } from "framer-motion";

const Hero = () => {
  // Support both introduction formats
  const introduction = personalData.about?.introduction || personalData.intro;

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex items-center px-5 sm:px-8 lg:px-10 pt-28 pb-16"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-[-100px] w-80 h-80 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-[-100px] w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px]" />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Width of Hero Section */}
      <div className="relative z-10 w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-7 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Available for Opportunities
          </div>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-lg mb-3 font-medium"
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-tight mb-5"
          >
            {personalData.name}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              .
            </span>
          </motion.h1>

          {/* Professional Title */}
          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-6"
          >
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-[length:200%_auto]"
            >
              {personalData.title}
            </motion.span>
          </motion.h2>

          {/* Description */}
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-9">
            {introduction}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
            {/* View Projects */}
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300"
            >
              View Projects
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>

            {/* Download Resume */}
            <a
              href={resume}
              download="Sourabh-Chalke-Resume.pdf"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-slate-700 bg-white/5 hover:bg-white/10 hover:border-blue-500/50 text-white font-semibold hover:-translate-y-1 transition-all duration-300"
            >
              Download Resume
              <span className="group-hover:translate-y-1 transition-transform duration-300">
                ↓
              </span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center lg:justify-start">
            <SocialLinks />
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative group">
            {/* Outer Glow */}
            <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-slate-400 via-blue-400 to-slate-500 opacity-20 blur-2xl group-hover:opacity-35 transition duration-700" />

            {/* Gradient Border */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-br from-slate-300 via-blue-300 to-slate-400 shadow-2xl shadow-slate-400/20">
              {/* Image */}
              <img
                src={profileImage}
                alt={`${personalData.name} - Profile`}
                className="w-full h-full object-cover rounded-full border-4 border-slate-900 via-blue-300 group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            {/* Decorative Circle */}

            <div className="absolute bottom-8 -left-5 w-12 h-12 rounded-xl bg-slate-900 border border-blue-500/30 shadow-lg shadow-blue-500/10 flex items-center justify-center text-blue-400 text-xl font-bold">
              {"</>"}
            </div>

            {/* Floating Status */}
            <div className="absolute top-10 -right-8 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-slate-300 font-medium">
                Open to Work
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
