import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star } from "lucide-react";
import LostPanda from "../assets/lost_panda_404-removebg.png";


const NotFound = () => {
    // Generate some random stars
    const stars = Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 5 + 3,
        delay: Math.random() * 2,
    }));

    return (
        <div className="relative min-h-screen w-full bg-[#0a0a12] flex flex-col items-center justify-center overflow-hidden font-sans selection:bg-cyan-500/30">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1b] via-[#0a0a12] to-[#050508] pointer-events-none" />

            {/* Cosmic Texture / Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Floating Stars */}
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full bg-white opacity-40"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto space-y-8">

                {/* Floating Panda Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <motion.img
                        src={LostPanda}
                        alt="Lost Panda"
                        className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
                        animate={{
                            y: [-10, 10, -10],
                            rotate: [-1, 1, -1],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    {/* Subtle Holographic Ring underneath */}
                    <motion.div
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-12 bg-cyan-500/10 rounded-full blur-xl"
                        animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />
                </motion.div>

                {/* Typography */}
                <div className="space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 tracking-tight"
                    >
                        This panda got lost… <br className="hidden md:block" /> and so did you.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-gray-400 text-lg md:text-xl font-light max-w-md mx-auto"
                    >
                        The page you’re looking for doesn’t exist in this universe.
                    </motion.p>
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    <Link
                        to="/"
                        className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                        <span className="text-white font-medium tracking-wide">Return to Base</span>
                        <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-1 transition-transform duration-300 rotate-180" />

                        {/* Button Glow on Hover */}
                        <div className="absolute inset-0 rounded-full ring-1 ring-white/20 group-hover:ring-white/40 transition-all duration-500" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;