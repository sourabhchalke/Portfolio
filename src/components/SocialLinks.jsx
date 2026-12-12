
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
        className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400 hover:shadow-lg hover:shadow-blue-500/10"
        aria-label="GitHub"
      >
        <FaGithub
          size={21}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </a>

      {/* LinkedIn */}
      <a
        href={personalData.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400 hover:shadow-lg hover:shadow-blue-500/10"
        aria-label="LinkedIn"
      >
        <FaLinkedin
          size={21}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </a>

      {/* Email */}
      <a
        href={`mailto:${personalData.email}`}
        className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
        aria-label="Email"
      >
        <Mail
          size={21}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </a>

    </div>
  );
};

export default SocialLinks;
