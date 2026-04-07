import { ExternalLink, ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  summary: string;
  tags: string[];
  link?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <div
      className="group relative overflow-hidden"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Subtle glow on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
      
      {/* Main Card */}
      <div className="relative bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-500 group-hover:scale-[1.02] h-full flex flex-col">
        
        {/* Project Number Badge */}
        <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full bg-black border border-white/20 flex items-center justify-center backdrop-blur-sm">
          <span className="text-white/80 font-light text-lg">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        
        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-light text-white mb-4 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        
        {/* Divider */}
        <div className="h-px w-16 bg-gradient-to-r from-white/30 to-transparent mb-4" />
        
        {/* Description */}
        <p className="text-gray-400 mb-6 text-sm md:text-base leading-relaxed font-light flex-grow">
          {project.summary}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 bg-white/5 text-gray-300 text-xs font-light rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* View Project Link */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center justify-between text-white/60 hover:text-white transition-colors duration-300 pt-4 border-t border-white/5"
          >
            <span className="text-sm font-light tracking-wide">View Project</span>
            <ArrowUpRight className="w-5 h-5 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300" />
          </a>
        )}
        
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
};