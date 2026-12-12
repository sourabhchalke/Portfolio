
import { educationData } from "../data/educationData";
import SectionTitle from "../components/SectionTitle";

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-5 sm:px-8 lg:px-10 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

{/* Education width section */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[70%] mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="Education"
          subtitle="My academic background and educational journey."
        />

        {/* Education Timeline */}
        <div className="relative mt-16 ml-3 sm:ml-6">

          {/* Timeline Line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent" />

          <div className="space-y-10">

            {educationData.map((item) => (
              <div
                key={item.id}
                className="relative pl-8 sm:pl-12 group"
              >

                {/* Timeline Marker */}
                <div className="absolute -left-[9px] top-7 w-5 h-5 rounded-full bg-slate-950 border-[3px] border-blue-500 group-hover:border-cyan-400 group-hover:scale-125 transition-all duration-300 z-10">
                  <div className="absolute inset-1 rounded-full bg-blue-500" />
                </div>

                {/* Education Card */}
                <div className="relative overflow-hidden rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 hover:border-blue-500/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">

                  {/* Card Glow */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all duration-500" />

                  <div className="relative z-10">

                    {/* Duration and Number */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold">
                        <span className="text-base">📅</span>
                        {item.duration}
                      </span>

                    

                    </div>

                    {/* Degree */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                      {item.degree}
                    </h3>

                    {/* Institution */}
                    <div className="flex items-start gap-2 text-slate-300 mb-4">
                      <span className="text-blue-400 mt-0.5">🎓</span>
                      <h4 className="font-medium leading-relaxed">
                        {item.institution}
                      </h4>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm sm:text-base leading-7">
                      {item.description}
                    </p>

                    {/* Bottom Accent */}
                    <div className="w-12 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mt-6 group-hover:w-20 transition-all duration-300" />

                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
