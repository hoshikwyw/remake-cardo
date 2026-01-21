function Solution({ solution, images }) {
  return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto max-w-6xl text-slate-900 dark:text-white">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
          {solution.label}
        </span>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl text-slate-900 dark:text-white">
          {solution.title}
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          {solution.subtitle}
        </p>
        <p className="mt-3 max-w-3xl text-sm text-slate-500 dark:text-slate-400">
          {solution.description}
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-blue-900/30">
            <span className="absolute right-6 top-6 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              {solution.left.label}
            </span>
            <div className="space-y-6 pr-20">
              <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">{solution.left.title}</h3>
              {solution.left.description && (
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {solution.left.description}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {solution.left.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {solution.left.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg leading-none text-red-400">✕</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                {solution.left.cta}
              </button>
            </div>
          </article>
          <article className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-indigo-50 p-8 shadow-lg shadow-blue-200/30 dark:border-white/10 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950 dark:shadow-blue-900/30">
            <span className="absolute right-6 top-6 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              {solution.right.label}
            </span>
            <div className="space-y-6 pr-20">
              <h3 className="text-3xl font-semibold text-slate-900 dark:text-white">{solution.right.title}</h3>
              {solution.right.description && (
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {solution.right.description}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {solution.right.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {solution.right.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg leading-none text-blue-400">✓</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                {solution.right.cta}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Solution
