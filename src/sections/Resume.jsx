import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";

function Resume() {
  return (
    <a href={resume} download>
      Download Resume
    </a>
  );
}

export default Resume;