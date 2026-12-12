
import { useState, useEffect } from "react";

import {
  ArrowUp,
  Code2,
  Heart,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  const [showButton, setShowButton] = useState(false);

  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  // Show back-to-top button after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll page to top
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-300">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative z-10 w-full md:w-[90%] lg:w-[80%] mx-auto mt-5 mb-5">

        {/* Main Footer Content */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo and Copyright */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white transition-colors hover:text-blue-400"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white">
                <Code2 size={20} />
              </span>

              Sourabh
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                .
              </span>
            </a>

            <p className="mt-3 text-sm text-slate-400">
              © {currentYear} Sourabh Chalke. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">

            <a
              href="https://github.com/sourabhchalke"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/sourabh-chalke/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
            >
              <FaLinkedin size={20} />
            </a>

          </div>

          {/* Back To Top */}
          {showButton && (
            <button
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500 hover:text-white"
            >
              Back to Top

              <ArrowUp
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </button>
          )}

        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* Bottom Footer Text */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row">
          <p>
            Designed & Developed with{" "}
            <Heart
              size={13}
              className="mx-1 inline-block fill-red-500 text-red-500"
            />
            by Sourabh Chalke
          </p>

          <a
            href="#home"
            className="transition-colors hover:text-blue-400"
          >
            Back to Home
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
