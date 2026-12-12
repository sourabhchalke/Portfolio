
const SkillCard = ({ title, skills = [] }) => {
  return (
    <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />

      {/* Card Heading */}
      <div className="relative mb-5 flex items-center gap-3">
        <span className="h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-blue-500 to-cyan-400" />

        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-400">
          {title}
        </h3>
      </div>

      {/* Skills List */}
      <div className="relative flex flex-wrap gap-2.5">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
};

export default SkillCard;
