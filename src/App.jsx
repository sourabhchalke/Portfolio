import SectionTitle from "./components/SectionTitle";
import SkillCard from "./components/SkillCard";
import SocialLinks from "./components/SocialLinks";
import { personalData } from "./data/personalData";
import { skillsData } from "./data/skillsData";

function App() {
  return (
    <div>
      <SectionTitle
        eyebrow={personalData.about.introduction}
        title={personalData.title}
        description=""
      />
      <SocialLinks />
      <div className="grid md:grid-cols-3 gap-6">
        {skillsData.map((item) => (
          <SkillCard key={item.id} title={item.title} skills={item.skills} />
        ))}
      </div>
    </div>
  );
}

export default App;
