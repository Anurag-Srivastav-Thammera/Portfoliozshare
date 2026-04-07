

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Plus, X } from "lucide-react";
import { url } from "inspector";

const projectImages = [
    {
        id: 1,
        url: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1771134574/kraigita-home.jpg",
        title: "KrAiGita",
        category: "AI",
        description: "Spiritual & Professional Psychiatrist"
    },
    {
        id: 2,
        url: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1771134668/kraisphere-home.jpg",
        title: "KrAIsphere AI",
        category: "AI",
        description: "Personal intelligence system"
    },
    {
        id: 3,
        url: "/Images/Anurag-srivastav-thammera-DreamForgeNarrative.jpg",
        title: "DreamForge Narrative",
        category: "Cine-films",
        description: "DreamForge Narrative is an AI-powered creative engine that turns ideas into stories, illustrations, and cinematic short films — all inside one seamless studio.."
    }
];

export const ProjImages = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);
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

    // Prevent scroll when modal is open
    useEffect(() => {
        if (selectedImage) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedImage]);

    return (
        <>
            <section ref={sectionRef} className="relative py-32 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
                {/* Ambient Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"
                        style={{ animationDuration: "6s" }} />
                    <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"
                        style={{ animationDuration: "7s", animationDelay: "2s" }} />
                </div>

                {/* Subtle Grid */}
                <div className="absolute inset-0 opacity-[0.02]">
                    <div className="absolute inset-0" style={{
                        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "50px 50px"
                    }} />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}>
                        <h2 className="text-4xl md:text-6xl font-extralight text-white mb-6 tracking-tight">
                            Visual Gallery
                        </h2>
                        <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto mb-8">
                            A curated collection of visual projects and explorations
                        </p>
                        <div className="flex items-center justify-center">
                            <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        </div>
                    </div>

                    {/* Bento Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {projectImages.map((image, index) => (
                            <div
                                key={image.id}
                                className={`group relative overflow-hidden rounded-2xl transition-all duration-1000 cursor-pointer ${index === 0 ? 'md:col-span-2 md:row-span-2' : 'aspect-square'
                                    }`}
                                style={{
                                    transitionDelay: `${index * 100}ms`,
                                    opacity: isVisible ? 1 : 0,
                                    transform: isVisible ? "translateY(0)" : "translateY(30px)"
                                }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                onClick={() => setSelectedImage(image)}
                            >
                                {/* Background blur effect */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                                {/* Main container */}
                                <div className="relative h-full bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group-hover:border-white/20 transition-all duration-500">
                                    {/* Image */}
                                    <img
                                        src={image.url}
                                        alt={image.title}
                                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110  group-hover:grayscale-0"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                                    {/* Content */}
                                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                                        {/* Category Badge */}
                                        <div className={`mb-3 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                            }`}>
                                            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sky-400 text-xs font-light tracking-widest uppercase">
                                                {image.category}
                                            </span>
                                        </div>

                                        {/* Title - Always visible */}
                                        <h3 className="text-2xl md:text-3xl text-white font-custom mb-2 transition-all duration-500 group-hover:text-white">
                                            {image.title}
                                        </h3>

                                        {/* Description - Appears on hover */}
                                        <p className={`text-gray-400 text-sm font-light mb-4 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                            }`}>
                                            {image.description}
                                        </p>

                                        {/* View Button */}
                                        <div className={`transition-all duration-500 ${hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                            }`}>
                                            <button className="group/btn flex items-center gap-2 text-white/80 hover:text-white text-sm font-light">
                                                <span>View Project</span>
                                                <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Corner accent */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fullscreen Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    {/* Close Button */}
                    <button
                        className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white hover:text-black transition-all duration-300 z-10"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {/* Modal Content */}
                    <div
                        className="max-w-6xl w-full h-full max-h-[90vh] flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.url}
                            alt={selectedImage.title}
                            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                        />
                    </div>

                    {/* Info Bar */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-xl border border-white/20 rounded-full px-8 py-4 flex items-center gap-6">
                        <div>
                            <span className="text-sky-400 text-xs font-light tracking-widest uppercase block mb-1">
                                {selectedImage.category}
                            </span>
                            <h3 className="text-white text-xl font-custom">{selectedImage.title}</h3>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};