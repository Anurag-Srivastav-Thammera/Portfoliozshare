import { motion } from "framer-motion";

export const Name = () => {
    return (
        <div
            className="h-full w-full bg-black flex items-center justify-center relative overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: 'url(https://wallpapercave.com/wp/wp12733517.jpg)',
            }}
        >
            {/* Dark overlay for better text readability */}
            {/* <div className="absolute inset-0 bg-black/50" /> */}
            <div className="relative z-10 flex flex-col items-center w-full mx-auto px-4">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="font-black font-custom text-white leading-none select-none text-center"
                    style={{
                        fontSize: 'clamp(4rem, 18vw, 12rem)',
                        textShadow: '0 0 20px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0, 0, 0, 0.2)',
                        whiteSpace: 'nowrap',
                    }}
                >
                    ANURAG
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-white font-mono tracking-[0.5em] text-xs md:text-sm mt-2 uppercase self-end mr-4 sm:mr-10"
                >
                    AI Developer
                </motion.p>
            </div>
        </div>
    );
};
