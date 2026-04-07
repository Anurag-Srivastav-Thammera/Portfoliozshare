

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Snowflake, ArrowRight } from "lucide-react";

export const PreFooter = () => {
    const [ripples, setRipples] = React.useState([]);

    const createRipple = (event, buttonId) => {
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const newRipple = {
            x, y, size,
            id: Date.now() + Math.random(),
            buttonId
        };

        setRipples(prev => [...prev, newRipple]);
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== newRipple.id));
        }, 600);
    };

    return (
        <div className="py-20 px-4 flex flex-col justify-center items-center gap-14 relative overflow-hidden bg-black">

            {/* Animated premium nebula gradient */}
            <motion.div
                animate={{
                    background: [
                        "radial-gradient(circle at 20% 40%, rgba(168, 85, 247,0.18) 0%, transparent 70%)",
                        "radial-gradient(circle at 80% 60%, rgba(147, 51, 234,0.22) 0%, transparent 70%)",
                        "radial-gradient(circle at 20% 40%, rgba(168, 85, 247,0.18) 0%, transparent 70%)"
                    ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none blur-3xl"
            />

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-2 relative z-10"
            >
                <motion.h2
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-500 via-purple-300 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto] mb-3"
                >
                    Explore More
                </motion.h2>

                <div className="flex items-center justify-center">
                    <div className="h-px w-28 bg-gradient-to-r from-transparent via-purple-200/40 to-transparent" />
                </div>

                <p className="text-gray-400 text-lg mt-2">Discover my other layers</p>
            </motion.div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-12 relative z-20 w-full max-w-3xl">

                {/* =============== WRITER BUTTON =============== */}
                <a href="/writer" className="group w-full sm:w-auto">
                    <motion.div
                        whileHover={{ scale: 1.07, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        onMouseDown={(e) => createRipple(e, "writer")}
                        className="relative flex items-center justify-center gap-4 px-10 py-5 
                            bg-black/40 rounded-3xl border border-purple-500/20
                            hover:border-purple-400/40 transition-all duration-300 
                            backdrop-blur-xl overflow-hidden w-full"
                    >

                        {/* Ripple */}
                        {ripples
                            .filter(r => r.buttonId === "writer")
                            .map(r => (
                                <motion.span
                                    key={r.id}
                                    initial={{ scale: 0, opacity: 0.4 }}
                                    animate={{ scale: 2.5, opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute rounded-full bg-purple-600/40"
                                    style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
                                />
                            ))}

                        {/* Luxury shimmer */}
                        <motion.div
                            initial={{ x: "-120%" }}
                            animate={{ x: "-120%" }}
                            whileHover={{ x: "200%" }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/15 to-transparent"
                        />

                        {/* Icon */}
                        <motion.div
                            whileHover={{ rotate: 12 }}
                            transition={{ duration: 0.3 }}
                            className="p-2 rounded-xl bg-purple-600/10 group-hover:bg-purple-600/20"
                        >
                            <BookOpen className="w-6 h-6 text-purple-300" />
                        </motion.div>

                        {/* Text */}
                        <span className="font-semibold text-white text-lg tracking-wide">Writer</span>

                        {/* Arrow Animation */}
                        <motion.div
                            animate={{ x: [0, 6, 0] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                            className="opacity-70 group-hover:opacity-100"
                        >
                            <ArrowRight className="w-5 h-5 text-purple-300" />
                        </motion.div>

                    </motion.div>
                </a>

                {/* =============== KrAIonyX BUTTON (ENHANCED) =============== */}

                {/* Divider (hidden on mobile) */}
                {/* <div className="hidden sm:block h-16 w-px bg-gradient-to-b from-transparent via-purple-500/40 to-transparent" /> */}

                {/* KrAIonyX Button */}
                {/* <a href="/company" className="group w-full sm:w-auto">
                    <motion.div
                        whileHover={{ scale: 1.07, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        onMouseDown={(e) => createRipple(e, "company")}
                        className="relative flex items-center justify-center gap-4 px-10 py-5 
                            bg-black/40 rounded-3xl border border-purple-500/20
                            hover:border-purple-400/40 transition-all duration-300 
                            backdrop-blur-xl overflow-hidden w-full"
                    >
                        {ripples
                            .filter(r => r.buttonId === "company")
                            .map(r => (
                                <motion.span
                                    key={r.id}
                                    initial={{ scale: 0, opacity: 0.4 }}
                                    animate={{ scale: 2.5, opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute rounded-full bg-purple-600/40"
                                    style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
                                />
                            ))}
                        <motion.div
                            initial={{ x: "-120%" }}
                            animate={{ x: "-120%" }}
                            whileHover={{ x: "200%" }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/15 to-transparent"
                        />
                        <motion.div
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.7 }}
                            className="p-2 rounded-xl bg-purple-600/10 group-hover:bg-purple-600/20"
                        >
                            <Snowflake className="w-6 h-6 text-purple-300" />
                        </motion.div>
                        <span className="font-semibold text-white text-lg tracking-wide">Company</span>
                        <motion.div
                            animate={{ x: [0, 6, 0] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                            className="opacity-70 group-hover:opacity-100"
                        >
                            <ArrowRight className="w-5 h-5 text-purple-300" />
                        </motion.div>
                    </motion.div>
                </a> */}
            </div>

            {/* Floating particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        x: Math.random() * 500 - 250,
                        y: Math.random() * 200 - 100
                    }}
                    animate={{
                        opacity: [0, 0.4, 0],
                        y: [100, -80],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 4,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                        ease: "linear"
                    }}
                    className="absolute w-1.5 h-1.5 bg-purple-500 rounded-full pointer-events-none"
                    style={{ boxShadow: "0 0 10px 2px rgba(168,85,247,0.45)" }}
                />
            ))}
        </div>
    );
};