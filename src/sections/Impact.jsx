import React from 'react';

/**
 * Impact Component
 * FINAL REFINED WING DESIGN:
 * - Accurate Trapezoidal "Shrouds" that frame the header.
 * - Sharp inward-pointing diagonal edges with neon blue glow.
 * - Solid dark background fill for the wings to contrast against the center.
 * - Light mode: Soft gradient wings with subtle blue accents.
 */
function Impact({ impact, images }) {
    const cards = impact?.cards || [];
    const loopedCards = [...cards, ...cards];

    return (
        <section className="relative px-4 py-12 overflow-hidden sm:py-16 md:py-20 lg:py-24 reveal bg-slate-50 dark:bg-black">
            {/* --- PREMIUM WING SHROUDS BACKGROUND LAYER --- */}
            {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <svg
                    className="absolute hidden w-full h-full dark:block"
                    viewBox="0 0 1440 800"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="wingGlowDark" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
                        </linearGradient>

                        <filter id="glowBlurDark">
                            <feGaussianBlur stdDeviation="12" result="blur" />
                        </filter>
                    </defs>

                    <g>
                        <path
                            d="M0 0 H432 L216 500 H0 Z"
                            fill="#050505"
                        />
                        <path
                            d="M432 0 L216 500"
                            stroke="#3b82f6"
                            strokeWidth="4"
                            filter="url(#glowBlurDark)"
                            style={{ mixBlendMode: 'screen' }}
                        />
                        <path
                            d="M432 0 L216 500"
                            stroke="#60a5fa"
                            strokeWidth="0.5"
                            className="opacity-100"
                        />
                    </g>

                    <g>
                        <path
                            d="M1440 0 H1008 L1224 500 H1440 Z"
                            fill="#050505"
                        />
                        <path
                            d="M1008 0 L1224 500"
                            stroke="#3b82f6"
                            strokeWidth="4"
                            filter="url(#glowBlurDark)"
                            style={{ mixBlendMode: 'screen' }}
                        />
                        <path
                            d="M1008 0 L1224 500"
                            stroke="#60a5fa"
                            strokeWidth="0.5"
                            className="opacity-100"
                        />
                    </g>
                </svg>

                <svg
                    className="absolute block w-full h-full dark:hidden"
                    viewBox="0 0 1440 800"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="wingGlowLight" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0" />
                            <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.6" />
                        </linearGradient>

                        <filter id="glowBlurLight">
                            <feGaussianBlur stdDeviation="8" result="blur" />
                        </filter>
                    </defs>

                    <g>
                        <path
                            d="M0 0 H432 L216 500 H0 Z"
                            fill="#f1f5f9"
                        />
                        <path
                            d="M432 0 L216 500"
                            stroke="#93c5fd"
                            strokeWidth="3"
                            filter="url(#glowBlurLight)"
                            opacity="0.7"
                        />
                        <path
                            d="M432 0 L216 500"
                            stroke="#60a5fa"
                            strokeWidth="0.5"
                            opacity="0.5"
                        />
                    </g>

                    <g>
                        <path
                            d="M1440 0 H1008 L1224 500 H1440 Z"
                            fill="#f1f5f9"
                        />
                        <path
                            d="M1008 0 L1224 500"
                            stroke="#93c5fd"
                            strokeWidth="3"
                            filter="url(#glowBlurLight)"
                            opacity="0.7"
                        />
                        <path
                            d="M1008 0 L1224 500"
                            stroke="#60a5fa"
                            strokeWidth="0.5"
                            opacity="0.5"
                        />
                    </g>
                </svg>
            </div> */}

            <style>{`
        .scroll-track { 
          display: flex; 
          animation: scroll 60s linear infinite; 
          width: max-content; 
        }
        @keyframes scroll { 
          from { transform: translateX(0); } 
          to { transform: translateX(-50%); } 
        }
        .text-gradient {
          background: linear-gradient(to bottom, #1e293b 60%, #64748b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .dark .text-gradient {
          background: linear-gradient(to bottom, #ffffff 60%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

            {/* --- CONTENT LAYER --- */}
            <div className="relative z-10 px-2 mx-auto text-center max-w-7xl sm:px-4">
                {/* Label Badge */}
                <div className="flex justify-center mb-6 sm:mb-8">
                    <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 text-[9px] sm:text-[10px] font-bold tracking-[0.3em] uppercase border rounded-full border-slate-200 bg-white/70 text-slate-600 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]" />
                        {impact.label || "Impact"}
                    </span>
                </div>

                {/* Header Title - Specifically sized to fit between the wings */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-4 sm:mb-6 text-gradient leading-[1.05] max-w-4xl mx-auto px-2">
                    {impact.title || "Real Results from\nDigital Connections"}
                </h2>

                {/* Description */}
                <p className="max-w-md px-4 mx-auto mb-8 text-xs font-light leading-relaxed sm:mb-10 sm:text-sm md:text-base text-slate-600 dark:text-slate-400">
                    {impact.description || "See how Cardo improves the way professionals share and manage their business cards."}
                </p>

                {/* Blue CTA Button */}
                <div className="mb-16 sm:mb-20 md:mb-24 lg:mb-28">
                    <button
                        type="button"
                        className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-xs sm:text-sm font-bold text-white bg-blue-600 rounded-2xl shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all hover:scale-105 active:scale-95"
                    >
                        View About Cardo
                    </button>
                </div>

                {/* --- CARDS SCROLL --- */}
                <div className="relative">
                    {/* Side Gradients for Seamless Look */}
                    <div className="absolute top-0 bottom-0 left-0 z-20 w-20 sm:w-32 md:w-40 bg-gradient-to-r from-slate-50 via-slate-50/40 to-transparent dark:from-black dark:via-black/40 dark:to-transparent" />
                    <div className="absolute top-0 bottom-0 right-0 z-20 w-20 sm:w-32 md:w-40 bg-gradient-to-l from-slate-50 via-slate-50/40 to-transparent dark:from-black dark:via-black/40 dark:to-transparent" />

                    <div className="py-6 overflow-hidden sm:py-8 md:py-10">
                        <div className="gap-4 scroll-track sm:gap-6 md:gap-8">
                            {loopedCards.map((card, index) => (
                                <div
                                    key={`${card.title}-${index}`}
                                    className="relative w-[438px] h-[434px] flex-shrink-0 overflow-hidden rounded-[30px] sm:rounded-[35px] md:rounded-[45px] border border-slate-200/50 p-6 sm:p-7 md:p-8 text-left shadow-xl dark:border-white/10 dark:shadow-2xl bg-cover bg-center bg-no-repeat flex flex-col"
                                    style={{
                                        backgroundImage: `url(${images[index % images.length]})`
                                    }}
                                >
                                    {/* Overlay for text readability */}
                                    {/* <div className="absolute inset-0 bg-black/40 dark:bg-black/60 rounded-[30px] sm:rounded-[35px] md:rounded-[45px]" /> */}

                                    {/* Glassmorphism Info Box - Positioned at bottom */}
                                    <div className="relative z-10 mt-auto rounded-[25px] sm:rounded-[30px] md:rounded-[35px] bg-white/60 backdrop-blur-2xl border border-slate-200/50 p-5 sm:p-6 md:p-7 flex flex-col justify-between dark:bg-black/50 dark:border-white/5">
                                        <div>
                                            <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
                                                <h3 className="flex-1 text-lg font-bold leading-tight sm:text-xl text-slate-900 dark:text-white">{card.title}</h3>
                                                {card.badge && (
                                                    <span className="bg-blue-600 text-[8px] sm:text-[9px] font-black text-white px-1.5 sm:px-2 py-0.5 rounded uppercase flex-shrink-0">
                                                        {card.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs leading-relaxed sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                                                {card.description}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-6">
                                            {card.tags?.map((tag, i) => (
                                                <span key={i} className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-slate-100/80 border border-slate-200/50 text-[9px] sm:text-[10px] font-semibold text-slate-700 dark:bg-white/5 dark:border-white/10 dark:text-slate-300">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Impact;