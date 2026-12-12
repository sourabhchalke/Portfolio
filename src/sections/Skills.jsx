
import { skillsData } from "../data/skillsData";
import SkillCard from "../components/SkillCard";
import SectionTitle from "../components/SectionTitle";

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-5 sm:px-8 lg:px-10 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

{/* Skills width section */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[85%] mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I use to build modern web applications."
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

          {skillsData.map((category) => (
            <div
              key={category.id}
              className="group relative rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/40 p-1 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >

              {/* Card Inner */}
              <div className="relative h-full rounded-xl bg-slate-900/80 p-5 sm:p-6 overflow-hidden">

                {/* Hover Glow */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-blue-500/5 blur-3xl group-hover:bg-blue-500/10 transition-all duration-500" />

                {/* Category Number */}
               

                {/* Existing Skill Card */}
                <div className="relative z-10">
                  <SkillCard
                    title={category.title}
                    skills={category.skills}
                  />
                </div>

                {/* Bottom Accent */}
                <div className="relative z-10 w-10 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mt-5 group-hover:w-20 transition-all duration-300" />

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
