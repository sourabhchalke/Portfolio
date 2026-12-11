
import { skillsData } from "../data/skillsData";
import SkillCard from "../components/SkillCard";
import SectionTitle from "../components/SectionTitle";

function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I use to build modern web applications."
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skillsData.map((category) => (
            <SkillCard
              key={category.id}
              title={category.title}
              skills={category.skills}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
