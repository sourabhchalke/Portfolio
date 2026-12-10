
import { certificationsData } from "../data/certificationsData";
import { Award, ExternalLink } from "lucide-react";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Certifications
        </h2>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {certificationsData.map((certificate) => (
            <div
              key={certificate.id}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors"
            >

              {/* Icon */}
              <div className="mb-4">
                <Award size={32} className="text-blue-400" />
              </div>

              {/* Certificate Details */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {certificate.title}
              </h3>

              <p className="text-blue-400 text-sm">
                {certificate.provider}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {certificate.issueDate}
              </p>

              <p className="text-gray-300 text-sm mt-4 leading-relaxed">
                {certificate.description}
              </p>

              {/* Conditional Rendering */}
              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Certificate
                  <ExternalLink size={16} />
                </a>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Certifications;
