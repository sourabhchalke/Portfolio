import { projectsData } from "../data/projectsData";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;