import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsLoaded(true);

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const heroOpacity = Math.max(0, 1 - scrollY / 400);
  const scale = 1 + scrollY / 2000;

  const skills = [

    { name: "AI/ML", gradient: "from-purple-500 to-skyblue-500" }
  ];

  return (

    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-xl font-spacetron tracking-widest">
          <span className="bg-gradient-to-r from-accent-purple to-accent-teal bg-clip-text ">
            AS
          </span>
        </div>
        <div className="text-xl font-custom tracking-widest opacity-80">
          AI Space
        </div>
      </header>

      {/* Animated Background with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out"
        style={{
          backgroundImage: `url(https://i.pinimg.com/1200x/c6/01/1e/c6011e9dbb16ce9f25368c7830039fc0.jpg)`,
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(${scale * 1.1})`,
          opacity: heroOpacity,
        }}
      >
        {/* https://i.pinimg.com/1200x/c6/01/1e/c6011e9dbb16ce9f25368c7830039fc0.jpg */}
        {/* https://wallpapercave.com/wp/wp12251815.jpg */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        {/* <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" /> */}
      </div>

      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 opacity-20" style={{ opacity: heroOpacity * 0.2 }}>
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
          animation: 'gridMove 20s linear infinite'
        }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: heroOpacity }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: '5s', animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity: heroOpacity }}
      >
        

        {/* Main Heading */}
        <h1 className={`font-ethnocentric font-thin text-white mb-8 tracking-tight leading-tight transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <span className="text-5xl md:text-7xl lg:text-8xl">O</span>
          <span className="text-2xl md:text-4xl lg:text-5xl tracking-normal">bserve.</span>
          <br />
          <div className="my-2"></div>
          <span className="text-white/80 font-light">
            <span className="text-5xl md:text-7xl lg:text-8xl">I</span>
            <span className="text-2xl md:text-4xl lg:text-5xl tracking-normal">nnovate.</span>
          </span>
          <br />
          <div className="my-2"></div>
          <span className="text-white/60 font-extralight">
            <span className="text-5xl md:text-7xl lg:text-8xl">C</span>
            <span className="text-2xl md:text-4xl lg:text-5xl tracking-normal">reate.</span>
          </span>
        </h1>
        
      
        {/* Decorative Bottom Line */}
        <div className={`flex items-center justify-center transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: heroOpacity }}
      >
        {/* <span className="text-white/40 text-xs font-light tracking-widest uppercase">Scroll</span> */}
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-lg animate-pulse" />
          <div className="relative w-10 h-16 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(100px);
          }
        }
      `}</style>
    </section>
  );
};