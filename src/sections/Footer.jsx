function Footer({ footer }) {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-r from-white via-white to-indigo-50 px-4 py-12 text-slate-900 dark:border-white/10 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 dark:text-white">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em]">
              CARDO
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {footer.title}
            </p>
            <div className="flex max-w-xs items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-sm">
              <input
                type="email"
                placeholder={footer.emailPlaceholder === "Enter your email" ? "Enter Your Email..." : (footer.emailPlaceholder || "Enter Your Email...")}
                className="w-full bg-transparent text-[10px] text-slate-700 placeholder:text-slate-500 focus:outline-none dark:text-slate-200 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                className="whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-3 py-1.5 text-[10px] font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:from-blue-500 hover:to-blue-600"
              >
                {footer.subscribe}
              </button>
            </div>
            {/* App Store Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm-.71-1.71l2.27-2.27c.34.33.34.89 0 1.22l-2.27-2.22zm-2.27-2.23L6.05 2.66l10.76 6.12-2.99 2.9z" />
                </svg>
                <span className="leading-tight">GET IT ON<br />Google Play</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-medium text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <span className="leading-tight">Download on the<br />App Store</span>
              </button>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Pages
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {footer.pages.map((page) => (
                <li key={page}>{page}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Social
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {footer.social.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {/* Stats Box */}
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-white/10 dark:bg-white/5">
              <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {footer.statLabel} - {footer.statValue}
              </p>
            </div>
            {/* Video Thumbnail */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <div className="relative aspect-video bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900">
                {/* Geometric faceted pattern background */}
                <div className="absolute inset-0 opacity-30">
                  <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="facets" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                        <path d="M0,0 L60,0 L60,30 L30,45 L0,30 Z" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
                        <path d="M30,45 L60,30 L60,60 L30,60 Z" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
                        <path d="M0,30 L30,45 L30,60 L0,60 Z" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#facets)" />
                  </svg>
                </div>
                
                {/* Subtle credit card in bottom right */}
                <div className="absolute bottom-3 right-3 opacity-40">
                  <div className="relative rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 p-3 shadow-xl" style={{
                    width: '100px',
                    height: '60px',
                    transform: 'rotate(-8deg)'
                  }}>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-transparent" />
                    <div className="relative z-10 h-full flex flex-col justify-between text-white">
                      <div className="text-right">
                        <div className="text-[8px] opacity-80">AI RECOGNITION</div>
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-wider">CARDO</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Main text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                  <p className="text-lg font-bold text-white sm:text-xl md:text-2xl">
                    One Card. Always Updated.
                  </p>
                  <p className="mt-2 text-xs text-white/80 sm:text-sm">AI-POWERED</p>
                </div>
                
                {/* Play button overlay - centered */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/20">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-white/20">
                    <svg
                      className="ml-1 h-8 w-8 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500">
          <p>{footer.legal}</p>
          <div className="flex flex-wrap items-center gap-4">
            {footer.links.map((link, index) => (
              <div key={link} className="flex items-center gap-4">
                <span>{link}</span>
                {index < footer.links.length - 1 && (
                  <span className="h-3 w-px bg-slate-300 dark:bg-slate-600" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
