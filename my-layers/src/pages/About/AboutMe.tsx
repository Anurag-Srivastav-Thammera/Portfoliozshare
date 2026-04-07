import { useState, useEffect, useRef } from "react";
import { Mail, Github, Linkedin, Twitter, MapPin, Briefcase, Download, Eye } from "lucide-react";

export const AboutMe = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  const XIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  const socialLinks = [
    { icon: Mail, href: "mailto:anuragsrivastavthammera@gmail.com", label: "Email", color: "hover:text-red-400" },
    { icon: Github, href: "https://github.com/Anurag-Srivastav-Thammera", label: "GitHub", color: "hover:text-purple-400" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/anuragsrivatsav/", label: "LinkedIn", color: "hover:text-blue-400" },
    { icon: XIcon, href: "https://x.com/ThammeraAnurag", label: "X", color: "hover:text-white" }
  ];

  return (
    <section ref={sectionRef} className="relative bg-black overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
          <div className={`lg:col-span-2 flex justify-center lg:justify-start transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}>
            <div className="relative group">
              <div className="absolute " />

              <div className="relative w-full max-w-lg h-auto overflow-hidden rounded-b-full">
                <img
                  src="/Images/Anurag-Srivastav-Thammera-ProfilePicture.png"
                  alt="Anurag Srivastav Thammera"
                  className="w-full max-w-lg h-auto object-cover"
                />
                <div className="absolute inset-0 " />
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}>
              <h2 className="text-5xl md:text-6xl italic text-white mb-4 tracking-tight">
                About Me
              </h2>
              <div className="h-px w-24 bg-gradient-to-r from-sky-500/50 to-transparent" />
            </div>

            <div className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">Anurag Srivastav Thammera</h3>
              <p className="text-xl text-sky-400 font-light mb-6">AI Consultant and Agentic AI Engineer</p>

              <div className="flex flex-col gap-3 text-gray-400 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-sky-500/70" />
                  <span className="font-light">Hyderabad, Telangana</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-sky-500/70" />
                  <span className="font-light"> 1 Year Experience</span>
                </div>
              </div>
            </div>

            <div className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}>
              <p className="text-gray-300 leading-relaxed font-light text-lg">
                I’m an AI agentic engineer who enjoys turning wild ideas into working reality.
                {/* I run KrAIonyX, */},
                where I focus on building unique products that blend sci-fi imagination with the depth of Indian mythology and history.

                When I’m not deep in code, you'll find me writing stories, experimenting with new tech, or wandering into topics like humanoid robots, AI, future sciences, and anything that bends the limits of what we think is possible.
              </p>

              <p className="text-gray-400 leading-relaxed font-light">
                I build things that don’t exist yet—gadgets, intelligent systems, and apps inspired by sci-fi worlds. My work blends engineering with imagination, turning surreal ideas into real, usable experiences.
                Every project is a chance to push boundaries and create something truly original.
              </p>
            </div>

            <div className={`flex gap-4 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 ${social.color} hover:border-white/30 transition-all duration-300 hover:scale-110 backdrop-blur-sm bg-white/5`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className={`transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}>
              <a
                href="https://drive.google.com/file/d/1GDa_SceGHyfmLG1--egAeZucUP0-0t_m/view?usp=sharing" // Placeholder for actual resume link
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anurag Srivastav Thammera's Resume"
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-full font-light tracking-wide hover:shadow-lg hover:shadow-sky-500/50 transition-all duration-300 hover:scale-105 inline-flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  View Resume
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};