import { useState, useEffect, useRef } from "react";

export const SanskritSloka = () => {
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

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden"
    >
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
      {/* Ambient Background Elements */}
      {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div> */}

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-gingerbrand font-bold mb-4 drop-shadow-lg leading-tight cursor-pointer flex flex-wrap justify-center gap-[0.2em]">
          Sanskrit Sloka
        </h2>

        {/* Sanskrit Text */}
        <div className={`mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-transparent bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 bg-clip-text leading-relaxed tracking-wide">
            क्लैब्यं मा स्म गम: पार्थ नैतत्त्वय्युपपद्यते |
            <br />

            क्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप |

          </div>
          <h2 className="mt-6 text-lg md:text-xl text-white/70 font-light italic max-w-3xl mx-auto">
            "klaibyaṁ mā sma gamaḥ pārtha naitat tvayyupapadyate
            kṣhudraṁ hṛidaya-daurbalyaṁ tyaktvottiṣhṭha parantapa"
          </h2>
        </div>

        {/* Divider */}
        <div className={`flex items-center justify-center my-12 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}>
          <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* English Translation */}
        <div className={`space-y-8 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed italic max-w-3xl mx-auto">
            "O Arjuna! Do not yield to impotence. It does not befit you. Cast off this wretched weakness of heart. Arise, O scorcher of enemies!"
          </p>

          {/* Source */}
          <div className={`flex items-center justify-center gap-3 pt-4 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-amber-500/40" />
            <p className="text-sm tracking-widest text-transparent bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text uppercase font-light">
              Bhagavad Gita Chapter 2, Verse 3
            </p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-amber-500/40" />
          </div>
        </div>
      </div>
    </section>
  );
};