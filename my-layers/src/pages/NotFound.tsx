


import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";
import LostPanda from "../assets/lost_panda_404-removebg.png";
import SEO from "../components/SEO";

const NotFound = () => {
  // Generate fewer, more purposeful stars
  const stars = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 4 + 4,
    delay: Math.random() * 3,
  }));

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <SEO
        title="404 - Page Not Found | Anurag Srivastav Thammera"
        description="The page you are looking for does not exist. Return to the home page of Anurag Srivastav Thammera's portfolio."
      />

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://i.pinimg.com/736x/7f/47/ff/7f47ffb0128ae98c7e56ca1c73c795f6.jpg')`,
        }}
      />

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Animated Stars Overlay */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.1, 0.6, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">

          {/* Panda Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <motion.div
              animate={{
                y: [-8, 8, -8],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <img
                src={LostPanda}
                alt="Lost Panda"
                className="w-72 h-72 lg:w-96 lg:h-96 object-contain drop-shadow-2xl"
              />

              {/* Glow under panda */}
              <motion.div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-56 h-16 bg-blue-400/20 rounded-full blur-2xl"
                animate={{
                  scale: [0.9, 1.1, 0.9],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>

          {/* Text Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 max-w-lg"
          >
            {/* 404 Number with Forest Animation */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                y: [0, -10, 0],
              }}
              transition={{
                scale: { duration: 0.5, delay: 0.3 },
                opacity: { duration: 0.5, delay: 0.3 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }, // Gentle float
              }}
              className="relative"
            >
              <h1
                className="text-9xl lg:text-[12rem] font-black leading-none select-none bg-cover bg-center bg-clip-text text-transparent drop-shadow-2xl"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=2074&auto=format&fit=crop')`, // Forest texture
                  WebkitBackgroundClip: "text",
                }}
              >
                404
              </h1>
            </motion.div>

            {/* Heading & Text */}
            <motion.div
              className="space-y-4 -mt-8 relative z-20"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2, // Stagger effect
                    delayChildren: 0.5
                  }
                }
              }}
            >
              <motion.h2
                className="text-4xl lg:text-6xl font-custom text-white leading-tight drop-shadow-lg"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
                }}
              >
                Page Not Found
              </motion.h2>
              <motion.p
                className="text-lg lg:text-xl text-gray-200 leading-relaxed drop-shadow-md max-w-md mx-auto lg:mx-0"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
                }}
              >
                Looks like this panda wandered off the path... and so did you.
              </motion.p>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
              <motion.a
                href="/"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Home className="w-5 h-5" />
                Go Home
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-lg"
              >
                Go Back
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;