import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";

function Resume() {
  return (
   <section id="resume">
     <a href={resume} download>
      Download Resume
    </a>
   </section>
  );
}

export default Resume;