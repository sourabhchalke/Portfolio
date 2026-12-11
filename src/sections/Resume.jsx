
import resume from "../assets/resume/Sourabh_Frontend_MernDeveloper.pdf";

function Resume() {
  return (
    <section id="resume" className="py-20 px-6 text-center">
      <h2 className="text-3xl font-bold mb-4">
        My Resume
      </h2>

      <p className="text-gray-600 mb-6">
        Download my resume to know more about my skills,
        education, and projects.
      </p>

      <a
        href={resume}
        download="Sourabh_Frontend_MernDeveloper.pdf"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Download Resume
      </a>
    </section>
  );
}

export default Resume;
