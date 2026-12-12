
import { certificationsData } from "../data/certificationsData";
import { Award, ExternalLink, CalendarDays } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-slate-900 text-white py-24 px-5 sm:px-8 lg:px-10 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications and courses that reflect my continuous learning journey."
        />

        {/* Certification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

          {certificationsData.map((certificate) => (
            <div
              key={certificate.id}
              className="group relative h-full overflow-hidden rounded-2xl bg-slate-950/70 border border-slate-800 p-6 sm:p-7 hover:border-blue-500/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >

              {/* Background Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-blue-500/5 blur-3xl group-hover:bg-blue-500/10 transition-all duration-500" />

              <div className="relative z-10 flex flex-col h-full">

                {/* Icon and Number */}
                <div className="flex items-center justify-between mb-6">

                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Award
                      size={30}
                      className="text-blue-400"
                      strokeWidth={1.8}
                    />
                  </div>


                </div>

                {/* Certificate Title */}
                <h3 className="text-xl font-bold text-white mb-3 leading-snug group-hover:text-blue-400 transition-colors duration-300">
                  {certificate.title}
                </h3>

                {/* Provider */}
                <p className="text-blue-400 text-sm font-semibold mb-4">
                  {certificate.provider}
                </p>

                {/* Issue Date */}
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <CalendarDays size={15} />
                  <span>{certificate.issueDate}</span>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-7 mb-6">
                  {certificate.description}
                </p>

                {/* Certificate Link */}
                {certificate.credentialUrl && (
                  <div className="mt-auto pt-4 border-t border-slate-800">
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-cyan-400 text-sm font-semibold transition-colors duration-300"
                    >
                      View Certificate
                      <ExternalLink
                        size={16}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      />
                    </a>
                  </div>
                )}

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-500" />

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;
