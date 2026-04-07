import { useState, useEffect, useRef } from "react";
import { Code, Award, Briefcase, Rocket } from "lucide-react";

interface CounterProps {
  target: number;
  label: string;
  suffix?: string;
  icon: any;
}

const Counter = ({ target, label, suffix = "+", icon: Icon }: CounterProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target]);

  return (
    <div
      ref={elementRef}
      className="group relative overflow-hidden"
    >
      {/* Card */}
      <div className="relative bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 hover:border-white/30 transition-all duration-500 hover:scale-105">
        {/* Icon */}
        <div className="relative mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-all duration-500">
            <Icon className="w-8 h-8 text-white/80" />
          </div>
        </div>

        {/* Counter */}
        <div className="text-5xl md:text-6xl font-extralight text-white mb-4 text-center">
          {count}{suffix}
        </div>

        {/* Label */}
        <div className="text-gray-400 text-center font-light text-sm md:text-base tracking-wide">
          {label}
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
};

export const Counters = () => {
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

  const stats = [
    {
      target: 22,
      label: "Projects Completed",
      icon: Code
    },
    {
      target: 15,
      label: "Certificates Earned",
      icon: Award
    },
    {
      target: 3,
      label: "Internships",
      icon: Briefcase
    },
    {
      target: 3,
      label: "Real-World Projects",
      icon: Rocket
    }
  ];

  return (
    <section ref={sectionRef} className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "4s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "5s", animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Title */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
          <h2 className="text-4xl md:text-6xl font-extralight italic text-white mb-4 tracking-tight">
            Experience at a Glance
          </h2>
          <p className="text-gray-400 text-lg mt-2">
            Here's a quick overview of my journey.
          </p>
          <div className="flex items-center justify-center mt-6">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
          </div>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`transition-all duration-1000`}
              style={{
                transitionDelay: `${index * 150}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)"
              }}
            >
              <Counter {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};