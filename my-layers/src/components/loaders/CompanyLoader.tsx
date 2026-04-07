import { motion } from "framer-motion";

export const CompanyLoader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <div className="relative">
                {/* Glow Effect */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Orbital Rings */}
                <div className="relative w-24 h-24">
                    <motion.div
                        className="absolute inset-0 rounded-full border border-white/10 border-t-white/40"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        className="absolute inset-2 rounded-full border border-white/5 border-b-white/30"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Center Logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <img
                                src="https://www.kraionyx.com/kraionyx-logo.png"
                                alt="KrAIonyX Logo"
                                className="w-12 h-12 object-contain"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>

            <motion.div
                className="absolute mt-32 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <p className="text-white text-sm font-bold tracking-[0.2em] uppercase mb-1">
                    KrAIonyX
                </p>
                <p className="text-white/40 text-[10px] tracking-widest uppercase">
                    Architecting Future
                </p>
            </motion.div>
        </div>
    );
};
