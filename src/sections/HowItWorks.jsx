function HowItWorks({ how, image }) {
    return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-6 text-slate-900 dark:text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                        {how.label}
                    </span>
                    <h2 className="whitespace-pre-line text-3xl font-semibold sm:text-4xl">
                        {how.title}
                    </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {how.description}
          </p>
                    <div className="space-y-4 pr-2">
                        {[...how.steps, ...how.steps].map((step, index) => (
              <div
                key={`${step.title}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/70 dark:shadow-blue-900/30"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-1 uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                                        {step.stage}
                                    </span>
                                </div>
                <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                                    {step.title}
                                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                    {step.description}
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {step.tags.map((tag) => (
                                        <span
                                            key={tag}
                      className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                {step.cta ? (
                                    <button
                                        type="button"
                                        className="mt-4 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                                    >
                                        {step.cta}
                                    </button>
                                ) : null}
                            </div>
                        ))}
                    </div>
                </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-200/40 lg:sticky lg:top-24 dark:border-white/10 dark:bg-slate-900/40 dark:shadow-blue-900/40">
                    <img
                        src={image}
                        alt={how.title}
                        className="h-full w-full rounded-2xl object-cover"
                    />
                </div>
            </div>
        </section>
    )
}

export default HowItWorks
