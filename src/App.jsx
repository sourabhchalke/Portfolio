
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
// import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="scroll-mt-24">
          <Hero />
        </section>

        {/* <section id="about" className="scroll-mt-24">
          <About />
        </section> */}

        <section id="skills" className="scroll-mt-24">
          <Skills />
        </section>

        <section id="projects" className="scroll-mt-24">
          <Projects />
        </section>

        <section id="education" className="scroll-mt-24">
          <Education />
        </section>

        <section id="certifications" className="scroll-mt-24">
          <Certifications />
        </section>

        <section id="resume" className="scroll-mt-24">
          <Resume />
        </section>

        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
