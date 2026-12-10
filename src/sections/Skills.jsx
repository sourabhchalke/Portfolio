import { skillsData } from "../data/skillsData";
import SkillCard from "../components/SkillCard";

function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {skillsData.map((category) => (
          <SkillCard
            key={category.id}
            title={category.title}
            skills={category.skills}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;