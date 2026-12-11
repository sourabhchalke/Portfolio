
import { projectsData } from "../data/projectsData";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="My Projects"
          subtitle="Here are some projects I've built using modern frontend, backend, and AI technologies."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
