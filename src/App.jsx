import SectionTitle from "./components/SectionTitle";

import SocialLinks from "./components/SocialLinks";
import { personalData } from "./data/personalData";

import Skills from "./sections/Skills";

function App() {
  return (
    <div>
      <SectionTitle
        eyebrow={personalData.about.introduction}
        title={personalData.title}
        description=""
      />
      <SocialLinks />
      <Skills/>
    </div>
  );
}

export default App;
