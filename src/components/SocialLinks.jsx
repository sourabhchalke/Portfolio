
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-4">

      {/* GitHub */}
      <a
        href="https://github.com/your-username"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="GitHub"
      >
        <FaGithub size={22} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com/in/your-username"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="LinkedIn"
      >
        <FaLinkedin size={22} />
      </a>

      {/* Email */}
      <a
        href="mailto:your-email@example.com"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="Email"
      >
        <Mail size={22} />
      </a>

    </div>
  );
};

export default SocialLinks;
