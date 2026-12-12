
import { projectsData } from "../data/projectsData";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-900 text-white py-24 px-5 sm:px-8 lg:px-10 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

{/* Projects width section */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[87%] mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="My Projects"
          subtitle="Here are some projects I've built using modern frontend, backend, and AI technologies."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 mt-14">

          {projectsData.map((project) => (
            <div
              key={project.id}
              className="group h-full rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <ProjectCard project={project} />
            </div>
          ))}

        </div>

        {/* Bottom Decorative Element */}
        <div className="flex justify-center mt-14">
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>

      </div>
    </section>
  );
}

export default Projects;
