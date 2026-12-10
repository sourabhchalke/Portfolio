function ProjectCard({ project }) {
  return (
    <div className="rounded-xl border p-5">
      <h3 className="text-xl font-bold">
        {project.name}
      </h3>

      <p className="mt-3">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.technologies.map((tech) => (
          <span key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <a href={project.githubUrl}>
        GitHub
      </a>
    </div>
  );
}

export default ProjectCard;