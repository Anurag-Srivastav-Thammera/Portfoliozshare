import { useState } from "react";
import { Share2, Linkedin, Link, Globe, Twitter, Instagram, Youtube, Github, Building2, BookOpen, Database, Cloud, Stethoscope, Brain, Sparkles, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const QRCodes = () => {
    const [cards, setCards] = useState([
        {
            id: 1,
            title: "LinkedIn",
            subtitle: "Professional Profile",
            color: "from-blue-600 to-cyan-600",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.linkedin.com/in/anuragsrivatsav/",
            description: "Connect with me on LinkedIn.",
            url: "https://www.linkedin.com/in/anuragsrivatsav/",
            icon: Linkedin
        },
        {
            id: 2,
            title: "LinkTree",
            subtitle: "All Links",
            color: "from-green-500 to-emerald-600",
            image: "/Images/anuragsrivastavthammeralinktree.svg",
            description: "Explore all my links in one place.",
            url: "https://linktr.ee/anuragsrivastavthammera",
            icon: Link
        },
        {
            id: 3,
            title: "ProductHunt",
            subtitle: "Maker Profile",
            color: "from-orange-500 to-red-500",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.producthunt.com/@anurag_srivastav_thammera",
            description: "See my launched products.",
            url: "https://www.producthunt.com/@anurag_srivastav_thammera",
            icon: Rocket
        },
        {
            id: 4,
            title: "X (Twitter)",
            subtitle: "Social Profile",
            color: "from-gray-700 to-black",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://x.com/ThammeraAnurag",
            description: "Follow me for updates.",
            url: "https://x.com/ThammeraAnurag",
            icon: Twitter
        },
        {
            id: 5,
            title: "Instagram",
            subtitle: "Creative Profile",
            color: "from-purple-600 via-pink-600 to-orange-500",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.instagram.com/anuragsrivatsav4/",
            description: "Follow my visual journey.",
            url: "https://www.instagram.com/anuragsrivatsav4/",
            icon: Instagram
        },
        {
            id: 6,
            title: "Kraionyx",
            subtitle: "Company Website",
            color: "from-blue-400 to-indigo-600",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://kraionyx.com/",
            description: "Visit Kraionyx official site.",
            url: "https://kraionyx.com/",
            icon: Building2
        },
        {
            id: 7,
            title: "Medium",
            subtitle: "Tech Blog",
            color: "from-gray-800 to-black",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://medium.com/@anuragsrivatsav",
            description: "Read my latest articles.",
            url: "https://medium.com/@anuragsrivatsav",
            icon: BookOpen
        },
        {
            id: 8,
            title: "Kaggle",
            subtitle: "Data Science",
            color: "from-blue-500 to-blue-700",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.kaggle.com/anuragsrivatsav",
            description: "Check out my datasets and notebooks.",
            url: "https://www.kaggle.com/anuragsrivatsav",
            icon: Database
        },
        {
            id: 9,
            title: "Google Skills Boost",
            subtitle: "Cloud Learning",
            color: "from-blue-400 via-red-400 to-yellow-400",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.cloudskillsboost.google/public_profiles/anuragsrivatsav",
            description: "My cloud certifications and badges.",
            url: "https://www.cloudskillsboost.google/public_profiles/anuragsrivatsav",
            icon: Cloud
        },
        {
            id: 10,
            title: "YouTube",
            subtitle: "Video Content",
            color: "from-red-600 to-red-700",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.youtube.com/@anuragsrivatsav",
            description: "Watch my video tutorials.",
            url: "https://www.youtube.com/@anuragsrivatsav",
            icon: Youtube
        },
        {
            id: 11,
            title: "GitHub",
            subtitle: "Code Repository",
            color: "from-gray-900 to-gray-700",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://github.com/anuragsrivatsav",
            description: "Explore my open-source projects.",
            url: "https://github.com/Anurag-Srivastav-Thammera",
            icon: Github
        },
        {
            id: 12,
            title: "KrAIzion AI α",
            subtitle: "Medical Platform",
            color: "from-teal-500 to-cyan-600",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://medq.site/",
            description: "Healthcare solutions platform.",
            url: "https://medq.live/",
            icon: Stethoscope
        },
        {
            id: 13,
            title: "KrAIsphere AI",
            subtitle: "Neuroscience Tool",
            color: "from-indigo-500 to-purple-600",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://neurodesk.org/",
            description: "Advanced neuroscience computing.",
            url: "https://neurodeskai.netlify.app/",
            icon: Brain
        },
        {
            id: 14,
            title: "KrAiGita",
            subtitle: "Digital Platform",
            color: "from-pink-500 to-rose-600",
            image: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://igita.org/",
            description: "Innovative digital solutions.",
            url: "https://kraigita.live/",
            icon: Sparkles
        }
    ]);

    const moveToEnd = (index: number) => {
        if (index === 0) {
            setCards((prevCards) => {
                const newCards = [...prevCards];
                const [removed] = newCards.splice(index, 1);
                newCards.push(removed);
                return newCards;
            });
        }
    };

    const handleShare = async (e: React.MouseEvent, card: any) => {
        e.stopPropagation();
        const shareData = {
            title: card.title,
            text: card.description,
            url: card.url || window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.error("Error sharing:", err);
            }
        } else {
            navigator.clipboard.writeText(shareData.url);
            alert("URL copied to clipboard!");
        }
    };

    return (
        <section className="py-12 lg:py-0 w-full h-full flex flex-col items-center justify-center relative overflow-hidden rounded-3xl lg:rounded-none">
            <div className="container mx-auto px-4 relative z-10 text-center mb-8 lg:mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                    Connect Instantly
                </h2>
                <p className="text-neutral-400 max-w-sm mx-auto text-sm md:text-base">
                    Tap the card to shuffle and find the QR code you need.
                </p>
            </div>

            <div className="relative w-full max-w-3xl h-[520px] flex items-center justify-center">
                <AnimatePresence>
                    {cards.map((qr, index) => {
                        const isFront = index === 0;
                        return (
                            <motion.div
                                key={qr.id}
                                layout
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{
                                    scale: 1 - index * 0.05,
                                    y: index * 20, // Adjusted visible stack
                                    opacity: 1 - index * 0.1, // Adjusted opacity for subtle depth
                                    zIndex: cards.length - index
                                }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => moveToEnd(index)}
                                className={`absolute top-0 w-[90%] max-w-[400px] h-[480px] bg-black border border-white/10 rounded-3xl p-6 flex flex-col items-center text-center shadow-2xl backdrop-blur-xl cursor-pointer select-none touch-pan-y
                                    ${isFront ? 'hover:scale-[1.02] active:scale-[0.98]' : ''}
                                `}
                                style={{
                                    boxShadow: `0 20px 40px -10px rgba(0,0,0,0.5)`
                                }}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-b ${qr.color} opacity-10 rounded-3xl`} />

                                <div className="absolute top-4 right-4 z-20">
                                    <button
                                        onClick={(e) => handleShare(e, qr)}
                                        className="p-2 bg-white/10 rounded-full hover:bg-white/20 hover:scale-110 transition-all active:scale-95 group/share"
                                        title="Share Profile"
                                    >
                                        <Share2 className="w-5 h-5 text-white/80 group-hover/share:text-white" />
                                    </button>
                                </div>

                                {/* Top: Icon */}
                                <div className={`relative w-16 h-16 rounded-full bg-gradient-to-r ${qr.color} p-0.5 mb-6 shadow-lg mt-6`}>
                                    <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                                        <qr.icon className="w-8 h-8 text-white" />
                                    </div>
                                </div>

                                {/* QR Code */}
                                <div className="relative w-48 h-48 bg-white p-3 rounded-2xl mb-6 shadow-inner">
                                    <img
                                        src={qr.image}
                                        alt={qr.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                {/* Bottom: Text Infos */}
                                <div className="flex flex-col items-center">
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {qr.title}
                                    </h3>
                                    <div className={`text-sm font-medium bg-gradient-to-r ${qr.color} bg-clip-text text-transparent mb-3`}>
                                        {qr.subtitle}
                                    </div>
                                    <p className="text-neutral-500 text-sm max-w-[280px]">
                                        {qr.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </section>
    );
};
