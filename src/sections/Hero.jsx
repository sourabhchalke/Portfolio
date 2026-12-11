
import { personalData } from "../data/personalData";
import SocialLinks from "../components/SocialLinks";

import profileImage from "../assets/images/profile-img.png";
import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";

const Hero = () => {
  // Support both introduction formats
  const introduction =
    personalData.about?.introduction || personalData.intro;

  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="order-2 md:order-1">

          {/* Open to Work Status */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Open to Work
          </div>

          {/* Name */}
          <p className="text-lg text-slate-400 mb-2">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            {personalData.name}
            <span className="text-blue-500">.</span>
          </h1>

          {/* Professional Title */}
          <h2 className="text-xl sm:text-2xl font-semibold text-blue-400 mb-6">
            {personalData.title}
          </h2>

          {/* Introduction */}
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            {introduction}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">

            {/* View Projects */}
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300"
            >
              View Projects →
            </a>

            {/* Download Resume */}
            <a
              href={resume}
              download="Sourabh-Chalke-Resume.pdf"
              className="px-6 py-3 border border-slate-600 hover:border-blue-500 hover:text-blue-400 text-white rounded-lg font-medium transition-all duration-300"
            >
              Download Resume ↓
            </a>

          </div>

          {/* Social Links */}
          <SocialLinks />

        </div>

        {/* Right Profile Image */}
        <div className="order-1 md:order-2 flex justify-center">

          <div className="relative">

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full"></div>

            {/* Profile Image */}
            <img
              src={profileImage}
              alt={`${personalData.name} - Profile`}
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-slate-800 shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
