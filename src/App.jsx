import SectionTitle from "./components/SectionTitle";
import SkillCard from "./components/SkillCard";
import SocialLinks from "./components/SocialLinks";

function App() {

  const skills = ["React.js", "JavaScript", "Tailwind CSS"];

  return (
    <div>
      <SectionTitle
        eyebrow="About Me"
        title="Who I Am"
        description="A little introduction about myself."
      />
      <SocialLinks/>
      <SkillCard title="Skills" skills={skills}/>
    </div>
  );
}

export default App;
