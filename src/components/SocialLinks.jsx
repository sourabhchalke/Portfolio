import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { personalData } from "../data/personalData";

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-4">
      {/* GitHub */}
      <a
        href={personalData.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="GitHub"
      >
        <FaGithub size={22} />
      </a>

      {/* LinkedIn */}
      <a
        href={personalData.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="LinkedIn"
      >
        <FaLinkedin size={22} />
      </a>

      {/* Email */}
      <a
        href={`mailto:${personalData.email}`}
        className="text-gray-400 hover:text-white transition-colors"
        aria-label="Email"
      >
        <Mail size={22} />
      </a>
    </div>
  );
};

export default SocialLinks;
