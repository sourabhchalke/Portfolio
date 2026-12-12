
import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";
import { FileText, Download, ArrowDownToLine, ShieldCheck } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

function Resume() {
  return (
    <section
      id="resume"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-5 sm:px-8 lg:px-10 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="My Resume"
          subtitle="Explore my technical skills, education, projects, and professional journey."
        />

        {/* Resume Card */}
        <div className="relative max-w-3xl mx-auto mt-14 p-8 sm:p-12 rounded-3xl bg-slate-900/70 backdrop-blur-xl border border-slate-800 shadow-2xl shadow-blue-500/5 text-center overflow-hidden group">

          {/* Card Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/15 transition-all duration-500" />

          <div className="relative z-10">

            {/* Resume Icon */}
            <div className="w-20 h-20 mx-auto mb-7 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <FileText
                size={40}
                className="text-blue-400"
                strokeWidth={1.5}
              />
            </div>

            {/* Heading */}
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Know More?
            </h3>

            {/* Description */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8">
              Download my resume to explore my technical skills,
              educational background, and development projects.
            </p>

            {/* Download Button */}
            <a
              href={resume}
              download="Sourabh_Frontend_MernDeveloper.pdf"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300"
            >
              <Download size={20} />
              Download My Resume
              <ArrowDownToLine
                size={18}
                className="group-hover:translate-y-1 transition-transform duration-300"
              />
            </a>

            {/* PDF Information */}
            <div className="flex flex-wrap items-center justify-center gap-5 mt-8 text-sm text-slate-500">

              <span className="inline-flex items-center gap-2">
                <FileText size={15} className="text-blue-400" />
                PDF Document
              </span>

              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} className="text-green-400" />
                Easy to Download
              </span>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Resume;
