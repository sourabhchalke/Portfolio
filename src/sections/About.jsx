import { personalData } from "../data/personalData";
import SectionTitle from "../components/SectionTitle";

const About = () => {
  const highlights = [
    {
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly interfaces using React.js, JavaScript, HTML, CSS, and Tailwind CSS.",
      icon: "💻",
      number: "01",
    },
    {
      title: "MERN Stack",
      description:
        "Developing full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
      icon: "🚀",
      number: "02",
    },
    {
      title: "Continuous Learning",
      description:
        "Improving my development skills by learning new technologies and building practical projects.",
      icon: "📚",
      number: "03",
    },
  ];

  const introduction = Array.isArray(personalData.about?.introduction)
    ? personalData.about.introduction.join(" ")
    : personalData.about?.introduction || personalData.intro;
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-900 text-white px-5 sm:px-8 lg:px-10 py-24 scroll-mt-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* About section width */}
      <div className="relative z-10 w-full md:w-[90%] lg:w-[85%] mx-auto">
        {/* Section Heading */}
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about me, my skills, and my development journey."
        />

        {/* Introduction */}
        <div className="max-w-4xl mx-auto text-center mt-10 mb-16">
          <p className="text-slate-300 text-base sm:text-lg leading-8 tracking-wide">
            {introduction}
          </p>

          {/* Decorative Line */}
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-7" />
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.number}
              className="group relative p-7 sm:p-8 rounded-2xl bg-slate-800/60 backdrop-blur-sm border border-slate-700/70 hover:border-blue-500/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden"
            >
              {/* Card Background Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all duration-500" />

              {/* Card Content */}
              <div className="relative z-10">
                {/* Number and Icon */}
                <div className="flex items-center justify-between mb-7">
                  <span className="text-sm font-bold tracking-widest text-slate-500">
                    {item.number}
                  </span>

                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-7">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="w-10 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mt-7 group-hover:w-20 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
