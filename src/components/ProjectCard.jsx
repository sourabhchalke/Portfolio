
function ProjectCard({ project }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10">

      {/* Project Screenshot */}
      <div className="relative h-48 overflow-hidden bg-slate-800">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`${project.name} screenshot`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">
            No Preview Available
          </div>
        )}

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
      </div>

      {/* Project Content */}
      <div className="relative p-6">

        {/* Top Gradient Glow */}
        <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

        {/* Project Name */}
        <h3 className="relative text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-400">
          {project.name}
        </h3>

        {/* Project Description */}
        <p className="relative mt-3 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="relative mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition-colors duration-300 hover:border-blue-400/50 hover:bg-blue-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="relative mt-6 flex flex-wrap gap-4 border-t border-slate-800 pt-4">

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-all duration-300 hover:gap-3 hover:text-blue-400"
          >
            View on GitHub ↗
          </a>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-all duration-300 hover:gap-3 hover:text-blue-400"
          >
            View Project ↗
          </a>

        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
