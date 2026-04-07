import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, BookOpen, Snowflake, ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { WelcomeLoader } from "../components/loaders/WelcomeLoader";
import SEO from "../components/SEO";

const WelcomeHall = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showLine1, setShowLine1] = useState(false);
  const [showLine2, setShowLine2] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // Toggle visibility based on whether hero is covered (1 viewport height)
      setIsHeroVisible(window.scrollY < window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const timer1 = setTimeout(() => setShowLine1(true), 500);
      const timer2 = setTimeout(() => setShowLine2(true), 1300);
      const timer3 = setTimeout(() => setShowCards(true), 1900);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isLoading]);

  // No-op for now as we use Link components directly
  // const handleNavigate = (path: string) => {
  //   navigate(path);
  // };

  if (isLoading) {
    return <WelcomeLoader />;
  }

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      <SEO
        title="Anurag Srivastav Thammera | Agentic AI Engineer & Founder"
        description="Official portfolio of Anurag Srivastav Thammera. Exploring the frontier of Agentic AI, autonomous systems, and creative intelligence."
        image="https://anuragsrivastavthammera.me/Images/favicon.ico"
        keywords="Anurag Srivastav Thammera, Thammera Anurag Srivastav, Agentic AI, AI Engineer, KrAIonyX Founder, Portfolio, AI Innovation"
        schema={{  
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Anurag Srivastav Thammera",
          "url": "https://anuragsrivastavthammera.me/",
          "jobTitle": "Agentic AI Engineer & Founder",
          "worksFor": {  
            "@type": "Organization",
            "name": "KrAIonyX",
            "url": "https://anuragsrivastavthammera.me/company"
          },
          "sameAs": [
            "https://www.linkedin.com/in/anuragsrivatsav/",
            "https://x.com/ThammeraAnurag",
            "https://github.com/Anurag-Srivastav-Thammera",
            "https://www.kraionyx.com/founders",
            "https://www.kraionyx.com/team"
          ]
        }}
      />
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 md:py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-xl font-spacetron tracking-normal md:tracking-widest">
          <span className="bg-gradient-to-r from-accent-purple to-accent-teal bg-clip-text ">
            AS
          </span>
        </div>
      </header >

      {/* Sticky Hero Section */}
      <div id="hero" className={`h-screen sticky top-0 flex items-center justify-center overflow-hidden ${isHeroVisible ? 'z-1' : '-z-10'}`}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://wallpapercave.com/wp/wp1818028.jpg)`,
            transform: `scale(${1 + scrollY / 2000})`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-8">
          {/* Decorative Heading */}
          <div className="text-7xl md:text-9xl font-extralight text-white mb-6 tracking-tight">
            Discover
          </div>
          {/* Main H1 for SEO */}
          <h1 className="text-2xl md:text-4xl font-[Audiowide] font-normal tracking-tight bg-gradient-to-r from-white to-gray-500 text-transparent bg-clip-text">
            The world of Anurag Srivastav
            <br />
            Thammera
          </h1>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/60 transition-opacity duration-300 ${scrollY > 100 ? 'opacity-0' : 'opacity-100'}`}
        >
          <ChevronDown className="w-8 h-8" />
        </div>
      </div>

      {/* Content Section (Slides over Hero) */}
      <div className="relative z-10 bg-black px-8 py-32 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto">
          {/* Animated Heading */}
          <div className="text-center mb-32 space-y-8">
            <h2
              className={`text-5xl md:text-7xl font-extralight text-white tracking-tight transition-all duration-1000 ${showLine1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            >
              Every person has layers
            </h2>
            <p
              className={`text-2xl md:text-3xl text-white/60 font-light transition-all duration-1000 delay-300 ${showLine2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            >
              Choose the one you want to see
            </p>
          </div>

          {/* Luxury Pill Navigation */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-500 ${showCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            {/* About Pill */}
            <Link
              to="/about"
              className="group w-full block relative overflow-hidden rounded-full border border-white/10 hover:border-white/30 transition-all duration-700 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/50 via-zinc-800/30 to-zinc-900/50" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative flex items-center justify-between p-8 md:p-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 backdrop-blur-sm">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-3xl md:text-4xl font-light text-white mb-1">About</h3>
                    <p className="text-white/50 text-sm md:text-base font-light">The Professional</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-white group-hover:translate-x-2 transition-all duration-500" />
              </div>
            </Link>

            {/* Writer Pill */}
            <Link
              to="/writer"
              className="group w-full block relative overflow-hidden rounded-full border border-white/10 hover:border-white/30 transition-all duration-700 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/50 via-zinc-800/30 to-zinc-900/50" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative flex items-center justify-between p-8 md:p-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 backdrop-blur-sm">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-3xl md:text-4xl font-light text-white mb-1">Writer</h3>
                    <p className="text-white/50 text-sm md:text-base font-light">The Storyteller</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-white group-hover:translate-x-2 transition-all duration-500" />
              </div>
            </Link>

            {/* Company Pill */}
            <Link
              to="/company"
              className="group w-full block relative overflow-hidden rounded-full border border-white/10 hover:border-white/30 transition-all duration-700 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/50 via-zinc-800/30 to-zinc-900/50" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative flex items-center justify-between p-8 md:p-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 backdrop-blur-sm">
                    <Snowflake className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-3xl md:text-4xl font-light text-white mb-1">Company</h3>
                    <p className="text-white/50 text-sm md:text-base font-light">The Visionary</p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-white group-hover:translate-x-2 transition-all duration-500" />
              </div>
            </Link>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </div>
  );
};

export default WelcomeHall;