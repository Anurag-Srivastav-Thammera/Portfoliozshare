
import { useState } from "react";
import { motion } from "framer-motion";
import { Rss, Hexagon, QrCode, RotateCw, Download } from "lucide-react";

export const ProfileCard = () => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = "/Images/AnuragSrivastavThammeraProfileCard.png";
        link.download = "Anurag-Srivastav-Profile-Card.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="py-24 bg-black flex flex-col justify-center items-center overflow-hidden relative min-h-[700px]">
            {/* Custom Styles for Texture and Glow */}
            <style>{`

    .card - glow {
    box - shadow: 0 0 60px - 15px rgba(25, 93, 230, 0.15);
}
                .engraved - text {
    text - shadow: 0 1px 0 rgba(255, 255, 255, 0.1), 0 - 1px 0 rgba(0, 0, 0, 0.5);
}
`}</style>

            {/* Header Text */}
            <div className="text-center mb-16 max-w-2xl relative z-10">
                <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-600">
                    The Profile Card
                </h1>
                <p className="text-slate-400 text-base md:text-lg">
                    A minimalist digital identity card showcasing my professional profile and technical expertise.
                </p>
            </div>

            <div className="relative w-full max-w-[480px] aspect-[1.58/1] group perspective-1000">
                <motion.div
                    className="w-full h-full relative transition-all duration-500 cursor-pointer"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    {/* FRONT FACE */}
                    <div
                        className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#2a2a2e] to-[#0a0a0c] border border-slate-700/50 shadow-2xl  overflow-hidden"
                        style={{ backfaceVisibility: "hidden" }}
                    >
                        {/* Texture Layer */}
                        <div className="absolute inset-0 card-texture opacity-80 z-10 pointer-events-none"></div>

                        <div className="relative z-20 w-full h-full flex flex-col justify-between p-6 sm:p-8">
                            {/* <div className="flex justify-end items-start w-full opacity-40">
                                <img src="https://www.kraionyx.com/kraionyx-logo.png" alt="KrAIonyX-Logo" className="w-10 h-10 object-contain" />
                            </div> */}

                            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                                {/* Soft Halo / Vignette - Adjusted for watermark effect */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />

                                <div className="relative">
                                    <img
                                        src="/TAS-logo.png"
                                        alt="Profile Icon"
                                        className="w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] object-contain brightness-110"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-row items-end justify-between mt-auto">
                                <div className="flex flex-col gap-1">
                                    <div className="h-0.5 w-8 bg-white mb-3"></div>
                                    <h2 className="text-white text-xl sm:text-2xl font-custom tracking-[0.15em] uppercase leading-none">
                                        Anurag Srivastav Thammera
                                    </h2>
                                    <p className="text-slate-400 text-xs sm:text-sm font-sans tracking-[0.2em] uppercase mt-1">
                                        <span>Developer</span>
                                        <span className="text-gray-400">•</span>
                                        <span>Writer</span>
                                        <span className="text-gray-400">•</span>
                                        <span>Innovator</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-30" />
                    </div>

                    {/* BACK FACE */}
                    <div
                        className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#2a2a2e] to-[#0a0a0c] border border-slate-700/50 shadow-2xl card-glow overflow-hidden select-none"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                        <div className="absolute inset-0 card-texture opacity-60 mix-blend-overlay pointer-events-none"></div>
                        <div className="relative h-full w-full flex flex-col justify-between p-8">
                            {/* Top Branding */}
                            <div className="w-full flex justify-between items-start opacity-30">
                                <div className="h-12 w-12 flex items-center justify-center">
                                    <img src="https://www.kraionyx.com/kraionyx-logo.png" alt="Kraionyx Logo" className="w-6 h-6 object-contain opacity-40" />
                                </div>
                            </div>

                            {/* Center Text */}
                            <div className="absolute font-ethnocentric inset-0 flex items-center justify-center pointer-events-none">
                                <div className="flex flex-row items-center gap-2 sm:gap-4 engraved-text text-white/20">
                                    <h2 className="text-[10px] sm:text-base font-bold tracking-[0.2em]">
                                        <span className="text-2xl sm:text-4xl mr-1">O</span>BSERVE.
                                    </h2>
                                    <h2 className="text-[10px] sm:text-base font-bold tracking-[0.2em]">
                                        <span className="text-2xl sm:text-4xl mr-1">I</span>NNOVATE.
                                    </h2>
                                    <h2 className="text-[10px] sm:text-base font-bold tracking-[0.2em]">
                                        <span className="text-2xl sm:text-4xl mr-1">C</span>REATE.
                                    </h2>
                                </div>
                            </div>

                            {/* Bottom Area */}
                            <div className="w-full flex justify-between items-end mt-auto">
                                {/* Left Side: Contact Info */}
                                <div className="flex flex-col gap-1 text-[10px] text-gray-400 font-mono tracking-wider">
                                    <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                        <span>anuragsrivastavthammera@gmail.com</span>
                                    </div>
                                    <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                        <span>founder@kraionyx.com</span>
                                    </div>
                                    <div className="mt-1 text-white/30 font-bold uppercase tracking-[0.1em]">
                                        Powered by KrAIonyX
                                    </div>
                                </div>

                                {/* Right Side: Authentic QR Code */}
                                <div className="flex flex-col items-end gap-1">
                                    {/* <span className="text-[9px] font-medium tracking-widest text-white/30 uppercase">Scan to Connect</span> */}
                                    <div className="size-16 bg-white rounded flex items-center justify-center overflow-hidden relative shadow-lg">
                                        <img
                                            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.google.com/search?q=anurag+srivastav+thammera"
                                            alt="Scan QR"
                                            className="w-14 h-14"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Controls */}
            <div className="mt-12 flex items-center gap-4">
                <button
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="group flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 hover:border-[#195de6]/50 transition-all shadow-lg active:scale-95"
                >
                    <RotateCw className={`w - 5 h - 5 transition - transform duration - 500 ${isFlipped ? '-rotate-180' : ''} `} />
                    <span>Flip Card</span>
                </button>

                <button
                    onClick={handleDownload}
                    className="group flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 hover:border-green-500/50 transition-all shadow-lg active:scale-95"
                >
                    <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>Download</span>
                </button>
            </div>
        </section>
    );
};

