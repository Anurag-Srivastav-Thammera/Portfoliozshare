import { useState, useEffect, useRef } from "react";
import { Brain, Activity } from "lucide-react";

const OpenAILogo = () => (
  <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.0462 6.0462 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9723V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.3879-.6764zm-2.0225-6.4106l-4.4457-2.5673a4.5373 4.5373 0 0 1 6.1408 1.6464 4.48 4.48 0 0 1 .5346 3.0137l-.142-.0852-4.783-2.7583a.7759.7759 0 0 0-.7806 0l-5.8428 3.3685V7.9001a.0804.0804 0 0 1 .0332-.0615zM8.9334 11.971l2.2966-1.3254 2.3014 1.3207-.0048.0048-2.2967 1.3254-2.2966-1.3254z" />
  </svg>
);

// Mock projects data - replace with your actual import
const projects = [
  {
    id: 1,
    title: "KrAiGita — Spiritual & Professional Psychiatrist",
    summary: "From the Vedic sages to the epics of the Mahabharata, India has always explored the depths of the human mind and spirit. In an age crowded with stress, confusion, and emotional noise, KrAiGita revives this ancient legacy through AI—becoming a modern-day spiritual psychiatrist that helps you rediscover clarity, balance, and your true inner direction. Here, historic wisdom meets contemporary emotional well-being, guiding you toward the life you’re meant to live.",
    tags: ["React", "TypeScript", "Python", "TensorFlow"],
    link: "https://kraigita.live",
    badge: "OpenAI Selected Project",
    badgeIcon: <OpenAILogo />
  },
  {
    id: 2,
    title: "KrAIsphere AI — Smart, caring, and always one step ahead",
    summary: "It understands your habits, remembers your choices, and learns your rhythm day by day. KrAIsphere AI checks in on your wellbeing, nudges you toward better decisions, and boosts your productivity with a blend of emotional intelligence and advanced automation built around you. This isn’t a one-size-fits-all bot — it’s a Personal Intelligence Engine: adaptive agents, contextual memory, and privacy-first design working together so the more you use it, the smarter, kinder, and more effective it becomes.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    link: "https://kraisphereai.vercel.app",
    badge: "Personal Intelligence Engine",
    badgeIcon: <Brain className="w-4 h-4" />
  },
  {
    id: 3,
    title: "DreamForge Narrative — Your companion for infinite storytelling",
    summary: "DreamForge Narrative turns your ideas into fully formed stories, consistent illustrations, and cinematic AI-generated films in one seamless creative engine. It adapts to your style with narrative intelligence, worldbuilding support, and a flow-based workspace that moves effortlessly from writing to visuals to animation. Built to evolve with you, it’s a future-ready forge for crafting entire worlds.",
    tags: ["React", "MongoDB", "Express", "WebRTC"],
    link: "/dreamforge",
    badge: "Creative AI Suite",
    badgeIcon: <Activity className="w-4 h-4" />
  }
];

interface Project {
  id: number;
  title: string;
  summary: string;
  tags: string[];
  link?: string;
  badge?: string;
  badgeIcon?: React.ReactNode;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

const ProjectCard = ({ project, index, isVisible }: ProjectCardProps) => {
  return (
    <div
      className="group relative overflow-hidden transition-all duration-1000"
      style={{
        transitionDelay: `${index * 150}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)"
      }}
    >
      <div className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 bg-gradient-to-r from-teal-500/20 via-emerald-500/20 to-teal-500/20" />

      <div className="relative bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-500 group-hover:scale-[1.02] h-full flex flex-col">

        <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full bg-transparent border border-white/20 flex items-center justify-center backdrop-blur-sm">
          <span className="text-white/80 font-light text-lg">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="text-2xl md:text-3xl font-light mb-4 transition-colors text-teal-400 group-hover:text-teal-200">
          {project.title}
        </h3>

        {project.badge && (
          <div className="mb-6 flex">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full backdrop-blur-md shadow-[0_0_10px_-3px_rgba(20,184,166,0.15)] group-hover:bg-teal-500/15 transition-all duration-300">
              <span className="text-teal-400 animate-pulse">
                {project.badgeIcon}
              </span>
              <span className="text-[11px] uppercase tracking-widest font-semibold text-teal-300">
                {project.badge}
              </span>
            </div>
          </div>
        )}

        <div className="h-px w-16 mb-4 bg-gradient-to-r from-teal-500/30 to-transparent" />

        <p className="text-gray-400 mb-6 text-sm md:text-base leading-relaxed font-light flex-grow">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-xs font-light rounded-full border transition-all duration-300 bg-teal-900/10 text-teal-200/70 border-teal-500/20 hover:bg-teal-900/20 hover:border-teal-500/30"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center justify-between transition-colors duration-300 pt-4 border-t text-teal-400/60 hover:text-teal-300 border-teal-500/10"
          >
            <span className="text-sm font-light tracking-wide">View Project</span>
            <svg className="w-5 h-5 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
};

export const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
          <h2 className="text-4xl md:text-6xl font-extralight italic text-white mb-6 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            A selection of projects showcasing various technologies and problem-solving approaches
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};