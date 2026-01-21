function ImpactIntro() {
    return (
        <section className="relative w-full overflow-hidden bg-black px-4 py-20 sm:py-24 md:py-32">
            {/* Left edge diagonal gradient shape */}
            <div
                className="pointer-events-none absolute left-0 top-0 h-full w-[40%] opacity-30"
                style={{
                    background: "linear-gradient(135deg, rgba(30, 64, 175, 0.4) 0%, rgba(30, 64, 175, 0) 100%)",
                    clipPath: "polygon(0 0, 100% 0, 0 100%)",
                }}
            />

            {/* Right edge diagonal gradient shape */}
            <div
                className="pointer-events-none absolute right-0 top-0 h-full w-[40%] opacity-30"
                style={{
                    background: "linear-gradient(225deg, rgba(30, 64, 175, 0.4) 0%, rgba(30, 64, 175, 0) 100%)",
                    clipPath: "polygon(100% 0, 100% 100%, 0 0)",
                }}
            />

            {/* Left edge subtle blue radial glow */}
            <div
                className="pointer-events-none absolute left-0 top-1/2 h-[60%] w-[30%] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
                style={{
                    background: "radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, transparent 70%)",
                }}
            />

            {/* Right edge subtle blue radial glow */}
            <div
                className="pointer-events-none absolute right-0 top-1/2 h-[60%] w-[30%] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
                style={{
                    background: "radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, transparent 70%)",
                }}
            />

            {/* Centered Content */}
            <div className="relative z-10 mx-auto max-w-4xl text-center">
                {/* Pill Badge */}
                <div className="mb-8 flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-1.5 text-xs uppercase tracking-widest text-white backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        Impact
                    </span>
                </div>

                {/* Main Heading */}
                <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    <span className="block text-white">Real Results from</span>
                    <span className="block text-slate-400">Digital Connections</span>
                </h1>

                {/* Subheading */}
                <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:mb-12">
                    See how Cardo improves the way professionals share and manage their business cards.
                </p>

                {/* CTA Button */}
                <div className="flex justify-center">
                    <button
                        type="button"
                        className="rounded-lg bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/50 transition hover:bg-blue-500 sm:px-10 sm:py-4 sm:text-base"
                        style={{
                            boxShadow: "0 0 30px rgba(59, 130, 246, 0.5), inset 0 0 20px rgba(59, 130, 246, 0.1)",
                        }}
                    >
                        View About Cardo
                    </button>
                </div>
            </div>
        </section>
    )
}

export default ImpactIntro
