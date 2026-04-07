

import React from "react";
import { ArrowUp, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
export const Footer = () => {
    return (
        <footer className="relative bg-white overflow-hidden py-12 md:py-16 lg:py-0" style={{ minHeight: '350px' }}>
            {/* Subtle Luxury Background Accents */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Diagonal royal purple line - thicker */}
                <div
                    className="absolute w-full origin-top-left"
                    style={{
                        height: '2px',
                        background: 'rgba(109, 40, 217, 0.25)',
                        transform: 'rotate(15deg)',
                        top: '20%',
                        left: '-10%',
                        width: '120%'
                    }}
                />

                {/* Sky blue accent line */}
                <div
                    className="absolute w-1/3 origin-center"
                    style={{
                        height: '2px',
                        background: 'rgba(135, 206, 250, 0.4)',
                        top: '60%',
                        right: '10%',
                        width: '200px'
                    }}
                />

                {/* Top-left arc - thicker - royal purple */}
                <div
                    className="absolute -top-32 -left-32 w-64 h-64 rounded-full"
                    style={{
                        border: '3px solid rgba(109, 40, 217, 0.15)',
                    }}
                />

                {/* Bottom-right arc - thicker - sky blue */}
                <div
                    className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full"
                    style={{
                        border: '3px solid rgba(135, 206, 250, 0.2)',
                    }}
                />

                {/* Art Deco corner flourishes - thicker - royal purple */}
                <div className="absolute top-8 left-8 w-16 h-16" style={{ opacity: 0.2 }}>
                    <div className="absolute w-full h-0.5 bg-purple-600 top-0 left-0" />
                    <div className="absolute w-0.5 h-full bg-purple-600 top-0 left-0" />
                </div>

                <div className="absolute bottom-8 right-8 w-16 h-16" style={{ opacity: 0.2 }}>
                    <div className="absolute w-full h-0.5 bg-sky-400 bottom-0 right-0" />
                    <div className="absolute w-0.5 h-full bg-sky-400 bottom-0 right-0" />
                </div>

                {/* Subtle crown motif - overlapping triangles - thicker - royal purple */}
                <div className="absolute right-[35%] top-1/2 -translate-y-1/2 hidden lg:flex items-end gap-1" style={{ opacity: 0.12 }}>
                    <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[20px] border-transparent border-b-purple-600" />
                    <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[24px] border-transparent border-b-purple-600" />
                    <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[20px] border-transparent border-b-purple-600" />
                </div>
            </div>

            {/* Main Content */}
            <div className="relative h-full max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-8 lg:py-0" style={{ minHeight: '300px' }}>

                {/* Desktop Layout */}
                <div className="hidden lg:flex h-full items-start justify-between pt-12">
                    {/* Left - Small Logo Portrait - Extreme Left & Top */}
                    <div className="flex flex-col items-center">
                        <div className="flex-shrink-0">
                            <img
                                src="/TAS-logo.png"
                                alt="Anurag-Srivastav-Logo"
                                className="h-16 w-auto object-contain hover:scn footeale-105 transition-transform duration-500"
                                style={{ filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.08))' }}
                            />
                        </div>
                        <p className="mt-2 text-lg font-ethnocentric" style={{ backgroundImage: 'linear-gradient(to right, #333, #000)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Anurag Srivastav</p>
                    </div>

                    {/* Right - Three Rows of Icons/Logos */}
                    <div className="flex flex-col items-end space-y-5">

                        {/* Row 1 - Social Media Icons (6 icons) */}
                        <div className="flex items-center gap-6">
                            <a
                                href="https://www.linkedin.com/in/anuragsrivatsav/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a
                                href="https://github.com/Anurag-Srivastav-Thammera"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="GitHub"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="https://x.com/ThammeraAnurag"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="Twitter"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:anuragsrivastavthammera@gmail.com"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="Email"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                            <a
                                href="https://kraionyx.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="KrAIonyX"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                            </a>
                            <a
                                href="/blog"
                                className="text-black hover:scale-125 transition-transform duration-300"
                                aria-label="Blog"
                            >
                                <BookOpen className="w-6 h-6" />
                            </a>
                            <Link
                                to="/wiki"
                                className="text-black hover:scale-125 transition-transform duration-300 flex items-center justify-center w-6 h-6 font-serif font-bold border-2 border-black rounded-sm text-[10px]"
                                aria-label="Wikipedia of anurag srivastav thammera"
                            >
                                W
                            </Link>
                            <Link
                                to="/company"
                                className="text-black hover:scale-125 transition-transform duration-300 flex items-center justify-center w-6 h-6 font-serif font-bold border-2 border-black rounded-sm text-[10px]"
                                aria-label="Company of anurag srivastav thammera"
                            >
                                C
                            </Link>
                        </div>

                        {/* Row 2 - 6 Tech/Tool Logo Images */}
                        <div className="flex items-center gap-6">
                            {[
                                { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcHc3LEYy9t1hlr-9kUbZ6_hJpu0J4Qyslug&s", alt: "HuggingFace", link: "https://huggingface.co/anuragsrivatsavthammera" },
                                { src: "https://www.svgrepo.com/show/331358/credly.svg", alt: "Credly", link: "https://www.credly.com/users/anurag-srivastav-thammera" },
                                { src: "https://accredible_temp_credential_images.s3-external-1.amazonaws.com/167085724576703620544817900388.png?cb=1670857323460", alt: "accredible", link: "https://www.credential.net/profile/anuragsrivastavthammera/wallet" },
                                { src: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1738738864/bhthtyglusmombge8a07.svg", alt: "google cloud skills boost", link: "https://www.skills.google/public_profiles/af9d1c52-af78-4f77-8e27-47f02007a0d9" },
                                { src: "https://www.vectorlogo.zone/logos/kaggle/kaggle-icon.svg", alt: "Kaggle", link: "https://www.kaggle.com/anuragsrivatsav" },
                                { src: "https://www.vectorlogo.zone/logos/medium/medium-icon.svg", alt: "Medium", link: "https://medium.com/@anuragsrivastavthammera" }
                            ].map((logo, index) => (
                                <a
                                    key={index}
                                    href={logo.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-8 flex items-center hover:scale-125 transition-transform duration-300 cursor-pointer"
                                >
                                    <img
                                        src={logo.src}
                                        alt={logo.alt}
                                        className="h-full w-auto object-contain"
                                        style={{ filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.1))' }}
                                    />
                                </a>
                            ))}
                        </div>

                        {/* Row 3 - 3 Product Logo Images (Larger) */}
                        <div className="flex items-center gap-8">
                            {[
                                { src: "https://kraisphere.vercel.app/assets/logo-BWIp8SUw.png", alt: "KrAIsphere AI", link: "https://neurodeskai.netlify.app/" },
                                { src: "https://www.kraigita.live/favicon.svg", alt: "KrAiGita-Anurag srivastav", link: "https://kraigita.live/" },
                                { src: "https://www.kraionyx.com/kraionyx-logo-black.png", alt: "Kraionyx", link: "https://kraionyx.com/" }
                            ].map((logo, index) => (
                                <a
                                    key={index}
                                    href={logo.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-10 flex items-center hover:scale-110 transition-transform duration-400 cursor-pointer"
                                >
                                    <img
                                        src={logo.src}
                                        alt={logo.alt}
                                        className="h-full w-auto object-contain"
                                        style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.12))' }}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile Layout */}
                <div className="flex lg:hidden flex-col items-center gap-8 py-8">
                    <img
                        src="/TAS-logo.png"
                        alt="Anurag Srivastav Logo"
                        className="h-20 w-auto object-contain hover:scale-105 transition-transform duration-500"
                        style={{ filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.08))' }}
                    />
                    <p className="mt-2 text-lg font-ethnocentric" style={{ backgroundImage: 'linear-gradient(to right, #333, #000)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Anurag Srivastav</p>


                    <div className="flex flex-col items-center space-y-4 w-full">
                        {/* Mobile Row 1 - Social Media Icons */}
                        <div className="flex items-center gap-4 flex-wrap justify-center">
                            <a href="https://www.linkedin.com/in/anuragsrivatsav/" target="_blank" rel="noopener noreferrer" className="text-black hover:scale-125 transition-transform duration-300" aria-label="LinkedIn">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a href="https://github.com/Anurag-Srivastav-Thammera" target="_blank" rel="noopener noreferrer" className="text-black hover:scale-125 transition-transform duration-300" aria-label="GitHub">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a href="https://x.com/ThammeraAnurag" target="_blank" rel="noopener noreferrer" className="text-black hover:scale-125 transition-transform duration-300" aria-label="Twitter">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a href="mailto:anuragsrivastavthammera@gmail.com" className="text-black hover:scale-125 transition-transform duration-300" aria-label="Email">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                            <a href="https://kraionyx.com/" target="_blank" rel="noopener noreferrer" className="text-black hover:scale-125 transition-transform duration-300" aria-label="KrAIonyX">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                            </a>
                            <a href="https://www.youtube.com/@anuragsrivastavthammera" target="_blank" rel="noopener noreferrer" className="text-black hover:scale-125 transition-transform duration-300" aria-label="YouTube">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                            <a href="/blog" className="text-black hover:scale-125 transition-transform duration-300" aria-label="Blog">
                                <BookOpen className="w-5 h-5" />
                            </a>
                        </div>

                        {/* Mobile Row 2 - 6 Tech Logos */}
                        <div className="flex items-center gap-4 flex-wrap justify-center">
                            {[
                                { src: "https://cdn.brandfetch.io/idGqKHD5xE/theme/dark/symbol.svg?k=bfHSJFAPEG", alt: "HuggingFace", link: "https://huggingface.co/anuragsrivatsavthammera" },
                                { src: "https://www.svgrepo.com/show/331358/credly.svg", alt: "Credly", link: "https://www.credly.com/users/anurag-srivastav-thammera" },
                                { src: "https://accredible_temp_credential_images.s3-external-1.amazonaws.com/167085724576703620544817900388.png?cb=1670857323460", alt: "accredible", link: "https://www.credential.net/profile/anuragsrivastavthammera/wallet" },
                                { src: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1738738864/bhthtyglusmombge8a07.svg", alt: "google cloud skills boost", link: "https://www.skills.google/public_profiles/af9d1c52-af78-4f77-8e27-47f02007a0d9" },
                                { src: "https://www.vectorlogo.zone/logos/kaggle/kaggle-icon.svg", alt: "Kaggle", link: "https://www.kaggle.com/anuragsrivatsav" },
                                { src: "https://www.vectorlogo.zone/logos/medium/medium-icon.svg", alt: "Medium", link: "https://medium.com/@anuragsrivastavthammera" }
                            ].map((logo, index) => (
                                <a key={index} href={logo.link} target="_blank" rel="noopener noreferrer" className="h-7 flex items-center hover:scale-125 transition-transform duration-300 cursor-pointer">
                                    <img src={logo.src} alt={logo.alt} className="h-full w-auto object-contain" style={{ filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.1))' }} />
                                </a>
                            ))}
                        </div>

                        {/* Mobile Row 3 - 3 Product Logos */}
                        <div className="flex items-center gap-6 flex-wrap justify-center">
                            {[
                                { src: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1744467743/aidesktop.png", alt: "KrAIsphere AI", link: "https://neurodeskai.netlify.app/" },
                                { src: "https://igita.netlify.app/iGita-logo.png", alt: "KrAiGita", link: "https://kraigita.live/" },
                                { src: "https://res.cloudinary.com/dvlgixtg8/image/upload/v1744463987/ujnggk5uncfudcptisak.png", alt: "Kraionyx", link: "https://kraionyx.com/" }

                            ].map((logo, index) => (
                                <a key={index} href={logo.link} target="_blank" rel="noopener noreferrer" className="h-9 flex items-center hover:scale-110 transition-transform duration-400 cursor-pointer">
                                    <img src={logo.src} alt={logo.alt} className="h-full w-auto object-contain" style={{ filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.12))' }} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright - Absolute positioned */}
            <div className="absolute bottom-4 md:bottom-8 left-0 right-0 pointer-events-none">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 flex justify-between items-end">
                    <p
                        className="text-xs text-black text-center lg:text-left pointer-events-auto"
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            letterSpacing: '0.08em',
                            opacity: 0.5
                        }}
                    >
                        © {new Date().getFullYear()} ANURAG. ALL RIGHTS RESERVED.
                    </p>

                    {/* Back to Top Button */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="pointer-events-auto flex items-center gap-2 text-xs font-medium text-black/50 hover:text-black transition-colors group"
                    >
                        <span className="uppercase tracking-wider">Back to Top</span>
                        <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};
