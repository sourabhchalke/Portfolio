
import SectionTitle from "./components/SectionTitle";

import SocialLinks from "./components/SocialLinks";
import { personalData } from "./data/personalData";
import Certifications from "./sections/Certifications";
import Education from "./sections/Education";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";

import Skills from "./sections/Skills";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    <Navbar/>
    <div>
      
      <SectionTitle
        eyebrow={personalData.about.introduction}
        title={personalData.title}
        description=""
      />
      <SocialLinks />
      <Skills/>
      <Projects/>
      <Education/>
      <Certifications/>
      <Resume/>
      <Contact/>
      <Footer/>
    </div>
    </>
  );
}

export default App;
