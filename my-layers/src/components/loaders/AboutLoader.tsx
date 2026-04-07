import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export const AboutLoader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <div className="relative w-24 h-24">
                {/* Data Stream Lines */}
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute left-1/2 top-1/2 w-full h-0.5 bg-sky-500/50"
                        style={{
                            rotate: i * 60,
                            translateX: "-50%",
                            translateY: "-50%"
                        }}
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{
                            scaleX: [0, 1.5, 0],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                        }}
                    />
                ))}

                {/* Hexagon Shape */}
                <motion.div
                    className="absolute inset-0 border-2 border-sky-500/30"
                    style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                {/* Inner Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <Code2 className="w-8 h-8 text-sky-400" />
                    </motion.div>
                </div>
            </div>

            <motion.div className="absolute mt-32 flex flex-col items-center gap-2">
                <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 h-1.5 bg-sky-500 rounded-full"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                        />
                    ))}
                </div>
                <p className="text-sky-500/60 text-xs font-mono tracking-widest uppercase">
                    Initializing System
                </p>
            </motion.div>
        </div>
    );
};
