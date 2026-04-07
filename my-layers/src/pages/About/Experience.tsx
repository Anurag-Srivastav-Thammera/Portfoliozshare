import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "AI ML Project with IIT Hyderabad & LV Prasad Eye Institute",
    company: "IIT Hyderabad X LV Prasad Eye Institute",
    period: "Aug 2024 - present",
    description: "Developed AI tele-ophthalmology solution for vision correction and accessibility. Created deep learning models for eye tracking and remote vision care delivery.",
    iconSrc: "https://upload.wikimedia.org/wikipedia/en/1/19/IIT_Hyderabad_Insignia.svg",
    dotColor: "bg-blue-500"
  },
  {
    title: "Alteryx Data Analytics Virtual Internship",
    company: "Alteryx",
    period: "July 2024 - Sept 2024",
    description: "Mastered data wrangling, blending, and advanced analytics on the Alteryx platform. Developed end-to-end workflows and streamlined reporting & automation.",
    iconSrc: "https://devtools.in/wp-content/uploads/2022/10/alteryx-with-text.png",
    dotColor: "bg-purple-500"
  },
  {
    title: "AICTE Google Generative AI Virtual Internship",
    company: "Google",
    period: "July 2024 - Sept 2024",
    description: "Mastered LLMs, responsible AI, and prompt design using Vertex AI and Google Gemini. Built AI apps using Streamlit and enhanced skills in transformers, BERT, and MLOps.",
    iconSrc: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1738738864/bhthtyglusmombge8a07.svg",
    dotColor: "bg-green-500"
  },
  {
    title: "Google Cloud Ready Facilitator",
    company: "Google",
    period: "Feb 2022 - present",
    description: "Mastered BigQuery, ML APIs, AutoML, and Vertex AI through monthly and weekly challenges. Applied GCP tools in real-world projects to gain hands-on cloud innovation experience.",
    iconSrc: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    dotColor: "bg-yellow-500"
  },
  {
    title: "Amazon ML Summer School",
    company: "Amazon",
    period: "September 2023 - October 2023",
    description: "Completed an intensive summer program on advanced ML techniques: CNNs, RNNs, transformers, and reinforcement learning. Collaborated with Amazon ML scientists on scalable model deployment and AWS tools. Contributed to research projects, exploring real-world ML pipelines.",
    iconSrc: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
    dotColor: "bg-orange-500"
  },
];

export const Experience = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold italic text-white">
            Professional Experience
          </h2>

          <p className="relative z-10 text-neutral-300 text-lg font-light max-w-2xl mx-auto mt-4 leading-relaxed">
            Here's a snapshot of my professional journey, highlighting key roles and achievements.
          </p>
          <div className="flex items-center justify-center mt-6">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
          </div>
        </div>


        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-neutral-700 last:pb-0 animate-fade-in group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Color dot instead of image */}
              <div className={`absolute -left-3 top-0 w-6 h-6 rounded-full ${exp.dotColor} border-2 border-neutral-700 group-hover:border-neutral-500 group-hover:scale-125 transition-all duration-300 shadow-lg`} />

              {/* Card with small icon */}
              <div className="relative bg-gradient-to-br from-neutral-900 to-black border border-neutral-700/40 rounded-lg overflow-hidden hover:border-neutral-500/60 hover:shadow-xl hover:shadow-white/5 transition-all duration-500">
                {/* Content Section */}
                <div className="p-6 flex gap-4">
                  {/* Small Icon Image */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16  p-3  group-hover:border-neutral-500/50 transition-all">
                      <img
                        src={exp.iconSrc}
                        alt={exp.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full" />

                    <h3 className="text-xl font-semibold mb-1 text-white">{exp.title}</h3>
                    <div className="text-neutral-300 font-medium mb-2">{exp.company}</div>
                    <div className="text-sm text-neutral-400 mb-3">{exp.period}</div>
                    <p className="text-neutral-400">{exp.description}</p>

                    {/* Bottom accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};