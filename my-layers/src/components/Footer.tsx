import { Link } from "react-router-dom";
import { User, BookOpen, Snowflake, Mail, Github, Linkedin, Twitter } from "lucide-react";

interface FooterProps {
  variant?: "default" | "writer" | "company" | "blog";
}

export const Footer = ({ variant = "default" }: FooterProps) => {
  const isWriter = variant === "writer";
  const isCompany = variant === "company";
  const isBlog = variant === "blog";

  const bgClass = isWriter
    ? "bg-[hsl(var(--writer-muted))]/30 border-t-2 border-[hsl(var(--writer-muted))]"
    : isCompany
      ? "border-t border-[hsl(var(--company-border))]"
      : isBlog
        ? "bg-white border-t border-gray-100" // Premium White for Blog
        : "bg-secondary/30 border-t border-border";

  const textClass = isWriter
    ? "text-[hsl(var(--writer-text))]"
    : isCompany
      ? "text-[hsl(var(--company-text))]"
      : isBlog
        ? "text-gray-900" // Dark text for white bg
        : "text-foreground";

  const hoverClass = isWriter
    ? "hover:text-[hsl(var(--writer-accent))]"
    : isCompany
      ? "hover:text-[hsl(var(--company-muted))]"
      : isBlog
        ? "hover:text-black hover:font-semibold" // Stronger hover for blog
        : "hover:text-primary";

  const fontClass = isWriter ? "font-serif" : "";

  return (
    <footer className={`${bgClass} py-12`}>
      <div className="container mx-auto px-6">
        {/* Navigation Links */}
        <div className="flex justify-center gap-8 mb-8">
          <Link to="/" className={`text-sm tracking-wide transition-colors ${hoverClass} ${fontClass} ${isWriter ? 'text-[hsl(var(--writer-text))]' : isCompany ? 'text-[hsl(var(--company-text))]' : isBlog ? 'text-gray-500' : 'text-muted-foreground'}`}>
            HOME
          </Link>
          <Link to="/about" className={`text-sm tracking-wide transition-colors ${hoverClass} ${fontClass} ${isWriter ? 'text-[hsl(var(--writer-text))]' : isCompany ? 'text-[hsl(var(--company-text))]' : isBlog ? 'text-gray-500' : 'text-muted-foreground'}`}>
            ABOUT
          </Link>
          <Link to="/blog" className={`text-sm tracking-wide transition-colors ${hoverClass} ${fontClass} ${isWriter ? 'text-[hsl(var(--writer-text))]' : isCompany ? 'text-[hsl(var(--company-text))]' : isBlog ? 'text-gray-500' : 'text-muted-foreground'}`}>
            BLOG
          </Link>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="mailto:hello@example.com"
            className={`p-3 rounded-full ${isCompany ? 'border border-[hsl(var(--company-border))] hover:border-[hsl(var(--company-text))]' : isWriter ? 'bg-white/60 hover:bg-[hsl(var(--writer-accent))] hover:text-white' : isBlog ? 'bg-gray-100 hover:bg-black hover:text-white text-black' : 'bg-card border border-border hover:bg-primary hover:text-primary-foreground'} transition-all hover:scale-110`}
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full ${isCompany ? 'border border-[hsl(var(--company-border))] hover:border-[hsl(var(--company-text))]' : isWriter ? 'bg-white/60 hover:bg-[hsl(var(--writer-accent))] hover:text-white' : isBlog ? 'bg-gray-100 hover:bg-black hover:text-white text-black' : 'bg-card border border-border hover:bg-primary hover:text-primary-foreground'} transition-all hover:scale-110`}
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full ${isCompany ? 'border border-[hsl(var(--company-border))] hover:border-[hsl(var(--company-text))]' : isWriter ? 'bg-white/60 hover:bg-[hsl(var(--writer-accent))] hover:text-white' : isBlog ? 'bg-gray-100 hover:bg-black hover:text-white text-black' : 'bg-card border border-border hover:bg-primary hover:text-primary-foreground'} transition-all hover:scale-110`}
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full ${isCompany ? 'border border-[hsl(var(--company-border))] hover:border-[hsl(var(--company-text))]' : isWriter ? 'bg-white/60 hover:bg-[hsl(var(--writer-accent))] hover:text-white' : isBlog ? 'bg-gray-100 hover:bg-black hover:text-white text-black' : 'bg-card border border-border hover:bg-primary hover:text-primary-foreground'} transition-all hover:scale-110`}
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className={`text-center text-sm ${isWriter ? 'text-[hsl(var(--writer-text))]/70' : isCompany ? 'text-[hsl(var(--company-muted))]' : isBlog ? 'text-gray-400' : 'text-muted-foreground'} ${fontClass}`}>
          <p>© {new Date().getFullYear()} Multi-World Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
