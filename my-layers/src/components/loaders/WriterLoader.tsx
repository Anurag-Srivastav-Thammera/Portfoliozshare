import { motion } from "framer-motion";

export const WriterLoader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            {/* SEO H1 for bots that crawl during loading state */}
            <h1 className="sr-only">The Writer - Anurag Srivastav Thammera</h1>
            <div className="relative">
                {/* Ink Spread Effect */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-400/20 rounded-full blur-2xl"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Writing Circle - Aligned with moon edge */}
                <svg className="w-32 h-32 rotate-[-90deg]">
                    <motion.circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        className="text-orange-400/30"
                    />
                    <motion.circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        className="text-orange-400"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                </svg>

                {/* Center Image with slide up animation */}
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
                    <motion.div
                        initial={{ y: 150 }}
                        animate={{ y: 0 }}
                        transition={{
                            duration: 1.5,
                            ease: "easeOut",
                            delay: 0.2
                        }}
                        className="w-32 h-32 flex items-center justify-center"
                    >
                        <img
                            src="https://res.cloudinary.com/dvlgixtg8/image/upload/e_improve:outdoor/qgftguizclr15w8vnil6"
                            alt="Logo"
                            className="w-48 h-48 object-cover "
                        />
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="absolute mt-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
                <p className="text-orange-400/80 text-sm font-serif italic tracking-wider">
                    Creating Worlds...
                </p>
            </motion.div>
        </div>
    );
};