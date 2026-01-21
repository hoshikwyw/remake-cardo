function About({ about, aboutImage }) {
  return (
    <section className="px-4 py-10 reveal bg-slate-50 dark:bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="p-1 bg-white border shadow-xl rounded-[20px] flex items-center justify-center border-slate-200 shadow-blue-200/40 dark:border-white/10 dark:bg-slate-900/40 dark:shadow-blue-900/30 w-full max-w-[528px] mx-auto aspect-[528/534]">
          <div className="w-full h-full rounded-[20px]">
            <img
              src={aboutImage}
              alt={about.title}
              className="object-cover w-full h-full rounded-[20px]"
            />
          </div>
        </div>
        <div className="space-y-6 text-slate-900 dark:text-white">
          <span 
            className="inline-flex items-center rounded-[10px] border border-slate-300/50 dark:border-white/5 border-solid p-[6px] text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200 backdrop-blur-sm bg-gradient-to-r from-blue-50/50 to-slate-100/50 dark:from-blue-500/8 dark:to-slate-500/10"
          >
            <span className="rounded-[6px] px-2 py-1 text-[10px] font-semibold text-white">•</span>
            <span>{about.label}</span>
          </span>
          <h2 className="text-3xl font-semibold whitespace-pre-line sm:text-4xl">
            {about.title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            {about.description}
          </p>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-200">
            {about.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="flex items-center justify-center mt-1 text-blue-600">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4 mt-[50px]">
            <button
              type="button"
              className="rounded-[10px] bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
            >
              {about.cta}
            </button>
            <div className="flex flex-col items-start gap-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="text-base text-slate-900 dark:text-white">
                ★★★★★
              </span>
              {about.trust}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
