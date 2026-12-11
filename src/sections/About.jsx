
import { personalData } from "../data/personalData";
import SectionTitle from "../components/SectionTitle";

const About = () => {
  const highlights = [
    {
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly interfaces using React.js, JavaScript, HTML, CSS, and Tailwind CSS.",
      icon: "💻",
    },
    {
      title: "MERN Stack",
      description:
        "Developing full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
      icon: "🚀",
    },
    {
      title: "Continuous Learning",
      description:
        "Improving my development skills by learning new technologies and building practical projects.",
      icon: "📚",
    },
  ];

  const introduction =
    personalData.about?.introduction || personalData.intro;

  return (
    <section
      id="about"
      className="bg-slate-900 text-white px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about me, my skills, and my development journey."
        />

        {/* Introduction */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {introduction}
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-4xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
