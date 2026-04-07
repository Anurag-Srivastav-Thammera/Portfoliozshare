import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Briefcase, Code, Mail, Layers, ChevronRight, Hexagon } from 'lucide-react';

const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Layers },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'contact', label: 'Contact', icon: Mail },
];

export const Sidebar = ({ shouldClose = false }: { shouldClose?: boolean }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    // Auto-close when shouldClose is true
    useEffect(() => {
        if (shouldClose) {
            setIsOpen(false);
        }
    }, [shouldClose]);

    // Scroll Spy Logic
    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (const section of sections) {
                if (section) {
                    const { offsetTop, offsetHeight } = section;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            // Optional: Close on click if desired, but for desktop usually keep open or let user decide.
            // keeping it open for better UX on desktop unless user explicitly closes it.
        }
    };

    return (
        <>
            {/* Tech Node Toggle Anchor */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -50, opacity: 0, scale: 0.5 }}
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 group"
                    >
                        <div className="relative flex items-center justify-center w-12 h-24 bg-black/40 backdrop-blur-md border-r border-y border-cyan-500/30 rounded-r-2xl shadow-[0_0_15px_rgba(6,182,212,0.15)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent rounded-r-2xl" />
                            <ChevronRight className="text-cyan-400 w-6 h-6 animate-pulse group-hover:scale-125 transition-transform" />
                            {/* Decorative Tech Lines */}
                            <div className="absolute -right-[1px] top-4 w-[2px] h-4 bg-cyan-500/50" />
                            <div className="absolute -right-[1px] bottom-4 w-[2px] h-4 bg-cyan-500/50" />
                        </div>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Holographic Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex items-center">
                        <motion.div
                            initial={{ x: -100, opacity: 0, scaleX: 0, filter: "blur(10px)" }}
                            animate={{ x: 0, opacity: 1, scaleX: 1, filter: "blur(0px)" }}
                            exit={{ x: -100, opacity: 0, scaleX: 0, filter: "blur(10px)" }}
                            transition={{ type: "spring", stiffness: 120, damping: 20 }}
                            className="relative w-[340px] h-[500px] flex items-center origin-left"
                        >
                            {/* Holographic Half-Circle Background */}
                            <div className="absolute left-[-120px] top-0 w-[340px] h-[500px] bg-black/90 backdrop-blur-2xl border-r border-y border-cyan-500/20 rounded-r-[250px] shadow-[0_0_50px_rgba(6,182,212,0.15)] overflow-hidden">
                                {/* Grid Overlay */}
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 via-transparent to-transparent" />

                                {/* Animated Scanning Line */}
                                <motion.div
                                    animate={{ top: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="absolute left-0 w-full h-[1px] bg-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                                />
                            </div>

                            {/* Close Button (Tech Hexagon) */}
                            <motion.button
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                onClick={() => setIsOpen(false)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 text-cyan-500/50 hover:text-cyan-400 hover:rotate-90 transition-all duration-500"
                            >
                                <Hexagon size={24} strokeWidth={1.5} />
                            </motion.button>

                            {/* Navigation Items */}
                            <div className="relative z-10 flex flex-col gap-5 pl-8 w-full pr-16">
                                {navItems.map((item, index) => {
                                    const isActive = activeSection === item.id;

                                    return (
                                        <motion.button
                                            key={item.id}
                                            initial={{ x: -50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.1 + index * 0.05 }}
                                            onClick={() => scrollToSection(item.id)}
                                            className={`group flex items-center gap-4 transition-all duration-300 w-full ${isActive ? 'translate-x-4' : 'hover:translate-x-2'}`}
                                        >
                                            {/* Icon Container */}
                                            <div className={`relative p-2.5 rounded-xl border transition-all duration-300 ${isActive
                                                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                                                : 'bg-white/5 border-white/5 text-white/40 group-hover:border-cyan-500/30 group-hover:text-cyan-400'
                                                }`}>
                                                <item.icon size={18} />
                                                {/* Active Indicator Dot */}
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="activeDot"
                                                        className="absolute -right-1 -top-1 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                                                    />
                                                )}
                                            </div>

                                            {/* Label */}
                                            <span className={`text-sm font-light tracking-[0.2em] uppercase transition-all duration-300 ${isActive
                                                ? 'text-white text-shadow-glow'
                                                : 'text-white/30 group-hover:text-white/80'
                                                }`}>
                                                {item.label}
                                            </span>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Backdrop for mobile/tablet to close on click outside */}
                        <div
                            className="fixed inset-0 -z-10 w-screen h-screen"
                            onClick={() => setIsOpen(false)}
                        />
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};
