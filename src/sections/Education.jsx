
import { educationData } from "../data/educationData";

const Education = () => {
  return (
    <section id="education" className="py-20">

      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-white mb-12 text-center">
          Education
        </h2>

        <div className="relative border-l-2 border-blue-500 ml-3 space-y-10">

          {educationData.map((item) => (
            <div key={item.id} className="relative pl-8">

              {/* Timeline Circle */}
              <div className="absolute -left-2.5 top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-900"></div>

              {/* Education Card */}
              <div className="bg-gray-800 p-6 rounded-xl">

                <span className="text-blue-400 text-sm font-medium">
                  {item.duration}
                </span>

                <h3 className="text-xl font-semibold text-white mt-2">
                  {item.degree}
                </h3>

                <h4 className="text-gray-300 mt-1">
                  {item.institution}
                </h4>

                <p className="text-gray-400 mt-3 leading-relaxed">
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Education;
