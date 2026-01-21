function Testimonials({ testimonials }) {
  return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto max-w-6xl text-center text-slate-900 dark:text-white">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
          {testimonials.label}
        </span>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          {testimonials.title}
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          {testimonials.subtitle}
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          {testimonials.description}
        </p>
        <div className="mt-8">
          <button
            type="button"
            className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
          >
            {testimonials.cta}
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item, index) => (
            <article
              key={item.name}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-lg shadow-blue-200/40 dark:border-white/10 dark:bg-gray-800/90 dark:shadow-blue-900/40"
            >
              {/* Blue glowing line at top for first card */}
              {index === 0 && (
                <div className="absolute left-0 right-0 top-0 h-0.5 rounded-t-2xl bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              )}
              
              {/* Dismiss button (X icon) */}
              <button
                type="button"
                className="absolute right-4 top-4 text-slate-400 transition hover:text-slate-600 dark:text-white/70 dark:hover:text-white"
                aria-label="Dismiss"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Avatar */}
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-purple-100 text-slate-700 dark:from-blue-600/30 dark:to-purple-600/30 dark:text-white">
                  {item.avatar || (
                    <span className="text-2xl font-semibold">
                      {item.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                  )}
                </div>
              </div>

              {/* Stars */}
              <div className="mb-4 flex justify-center">
                <div className="flex gap-0.5 text-amber-400 dark:text-white">
                  ★★★★★
                </div>
              </div>

              {/* Quote */}
              <p className="mb-4 text-center text-sm leading-relaxed text-slate-700 dark:text-white">
                "{item.quote}"
              </p>

              {/* User Details */}
              <div className="text-center">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {item.name} · {item.role}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.company}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
