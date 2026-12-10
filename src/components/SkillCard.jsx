function SkillCard({ title, skills }) {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill) => (
          <span key={skill} className="rounded-full border px-3 py-1">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default SkillCard;