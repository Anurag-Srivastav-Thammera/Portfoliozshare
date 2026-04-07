import { useState, useEffect, useRef, useMemo } from "react";

const useCountTo = (target: number, duration: number) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        let rafId: number | null = null;

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * target));

            if (progress < 1) {
                rafId = requestAnimationFrame(animate);
            }
        };

        rafId = requestAnimationFrame(animate);

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [isVisible, target, duration]);

    return { count, elementRef };
};

const LottiePlayer = ({ src, className }: { src: string; className?: string }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: "100px" }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!shouldLoad) return;

        const loadLottie = async () => {
            if (containerRef.current) {
                // @ts-ignore
                const lottieElement = document.createElement('lottie-player');
                lottieElement.setAttribute('src', src);
                lottieElement.setAttribute('background', 'transparent');
                lottieElement.setAttribute('speed', '1');
                lottieElement.setAttribute('loop', '');
                lottieElement.setAttribute('autoplay', '');
                if (className) lottieElement.className = className;

                containerRef.current.innerHTML = '';
                containerRef.current.appendChild(lottieElement);
            }
        };

        if (!document.querySelector('script[src*="lottie-player"]')) {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
            script.onload = loadLottie;
            document.body.appendChild(script);
        } else {
            loadLottie();
        }

        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };
    }, [src, className, shouldLoad]);

    return <div ref={containerRef} className={className} />;
};

const FunStat = ({ value, label, unit, valueClassName, labelClassName }: { value: number; label: string; unit: string; valueClassName?: string; labelClassName?: string }) => {
    const { count, elementRef } = useCountTo(value, 2500);

    return (
        <div ref={elementRef} className="text-center">
            <div className={`text-6xl md:text-8xl font-extralight mb-4 ${valueClassName || 'text-white'}`}>
                {count.toLocaleString()}{unit}
            </div>
            <div className={`text-xl md:text-2xl font-light ${labelClassName || 'text-gray-400'}`}>{label}</div>
        </div>
    );
};

const StatSection = ({ lottieUrl, stats, animationPosition = "left" }: { lottieUrl: string; stats: any[]; animationPosition?: string }) => {
    return (
        <div className="relative min-h-[500px] flex items-center">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 w-full items-center ${animationPosition === "right" ? "lg:flex-row-reverse" : ""}`}>
                {/* Lottie Animation - Full Half */}
                <div className={`flex items-center justify-center ${animationPosition === "right" ? "lg:order-2" : ""}`}>
                    <div className="w-full max-w-lg aspect-square">
                        <LottiePlayer
                            src={lottieUrl}
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* Stats - Full Half */}
                <div className={`flex items-center justify-center ${animationPosition === "right" ? "lg:order-1" : ""}`}>
                    <div className="w-full">
                        {stats.map((stat: any, index: number) => (
                            <FunStat
                                key={index}
                                value={stat.value}
                                label={stat.label}
                                unit={stat.unit}
                                valueClassName={stat.valueClassName}
                                labelClassName={stat.labelClassName}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const FunStats = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const { coffeeStats, codeStats, agentStats } = useMemo(() => {
        const startDate = new Date('2025-12-01');
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - startDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const diffWeeks = Math.floor(diffDays / 7);
        const diffMonths = Math.floor(diffDays / 30);

        return {
            coffeeStats: 2847 + (diffDays * 2),
            codeStats: 500581 + (diffWeeks * 500),
            agentStats: 16 + (diffMonths * 2)
        };
    }, []);

    const statSections = [
        {
            lottieUrl: "https://lottie.host/a59ddcc6-050e-4173-bff7-6edb67745ee9/TRBCtFrSwu.json",
            position: "left",
            stats: [
                { value: coffeeStats, label: "Coffee Consumed", unit: " cups" }
            ]
        },
        {
            lottieUrl: "https://lottie.host/293d97c0-a8d9-4937-ae77-fcc8e54c6b4e/Py4lZvM5G4.json",
            position: "right",
            stats: [
                { value: codeStats, label: "Lines of Code", unit: "+" }
            ]
        },
        {
            lottieUrl: "https://lottie.host/9153eabb-c1fc-4667-9dae-1a759b2997b5/5vJ7MFCBhy.json",
            position: "left",
            stats: [
                { value: agentStats, label: "AI Agents Built", unit: "" }
            ]
        },
        {
            lottieUrl: "https://lottie.host/43d31605-faa1-4650-a4ed-000826287cf2/IclRiuYcdX.json",
            position: "right",
            stats: [
                { value: 45, label: "Stories Created", unit: "" }
            ]
        }
    ];

    return (
        <section ref={sectionRef} className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s" }} />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "7s", animationDelay: "2s" }} />
            </div>

            {/* Subtle Grid */}
            <div className="absolute inset-0 opacity-[0.02]">
                <div className="absolute inset-0" style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "50px 50px"
                }} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className={`max-w-7xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                    <div className="text-center mb-20">
                        <h3 className="text-4xl md:text-6xl font-extralight italic text-white mb-6">
                            Fun Stats
                        </h3>
                        <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto mb-8 text-center">
                            A quick peek at the milestones, moments, and madness that shaped my journey.                        </p>
                        <div className="flex items-center justify-center">
                            <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        </div>
                    </div>

                    {/* Stat Sections */}
                    <div className="space-y-32">
                        {statSections.map((section, index) => (
                            <div
                                key={index}
                                className="transition-all duration-1000"
                                style={{
                                    transitionDelay: `${index * 200}ms`,
                                    opacity: isVisible ? 1 : 0,
                                    transform: isVisible ? "translateY(0)" : "translateY(30px)"
                                }}
                            >
                                <StatSection
                                    lottieUrl={section.lottieUrl}
                                    stats={section.stats.map(stat => ({
                                        ...stat,
                                        valueClassName: "text-white", // Apply accent color to value
                                        labelClassName: "text-purple-400",  // Keep existing label color
                                    }))}
                                    animationPosition={section.position}
                                />
                            </div>

                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <a href="/fun-stats" className="inline-flex items-center gap-2 px-6 py-3 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 rounded-full text-amber-400 transition-all hover:scale-105 group">
                            <span className="font-serif italic text-lg text-white">Explore More Stats</span>
                            <svg className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};