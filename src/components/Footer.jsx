
import { useState, useEffect } from "react";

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
    <footer className="bg-slate-950 text-gray-300 py-8 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Name and Copyright */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-white">
              Sourabh Chalke
              <span className="text-blue-500">.</span>
            </h2>

            <p className="text-sm text-gray-400 mt-2">
              © {currentYear} Sourabh Chalke. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">

            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/yourusername/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>

          </div>

          {/* Back To Top */}
          {showButton && (
            <button
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition-all duration-300"
            >
              ↑ Back to top
            </button>
          )}

        </div>

      </div>

    </footer>
  );
};

export default Footer;
