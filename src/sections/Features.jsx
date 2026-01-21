function Features({ features, images }) {
  // Icon colors and SVG icons for each feature
  const iconConfigs = [
    {
      color: "bg-orange-500",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
        </svg>
      ),
    },
    {
      color: "bg-gray-600",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
        </svg>
      ),
    },
    {
      color: "bg-blue-500",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          <path d="M19 10h-2v2h-2v2h2v2h2v-2h2v-2h-2z" />
        </svg>
      ),
    },
    {
      color: "bg-purple-500",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      ),
    },
    {
      color: "bg-yellow-500",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
        </svg>
      ),
    },
    {
      color: "bg-green-500",
      icon: (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="reveal relative overflow-hidden bg-slate-50 px-4 py-16 dark:bg-gradient-to-b dark:from-black dark:via-slate-900 dark:to-black">
      {/* Glowing blue background accents - Light mode subtle, Dark mode prominent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -top-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl dark:bg-blue-500/20"></div>
        <div className="absolute -right-40 -bottom-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl dark:bg-blue-500/20"></div>
      </div>

      <div className="relative mx-auto max-w-6xl text-center text-slate-900 dark:text-white">
        {/* Features Tag */}
        <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 text-xs uppercase tracking-widest text-slate-600 backdrop-blur-sm dark:border-white/20 dark:bg-black/50 dark:text-white">
          <span className="w-1.5 h-1.5 bg-slate-600 rounded-sm dark:bg-white"></span>
          {features.label}
        </span>

        {/* Title */}
        <h2 className="mt-6 whitespace-pre-line text-4xl font-semibold text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          {features.title}
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          {features.description}
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <button
            type="button"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 hover:shadow-blue-500/40 hover:scale-105 dark:shadow-blue-600/50 dark:hover:shadow-blue-500/60"
          >
            {features.cta}
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.items.map((feature, index) => {
            const iconConfig = iconConfigs[index] || iconConfigs[0]
            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 text-left shadow-lg shadow-blue-200/40 transition-all hover:border-slate-300 hover:shadow-xl hover:shadow-blue-300/50 hover:scale-[1.02] dark:border-white/10 dark:bg-slate-950/80 dark:shadow-blue-900/40 dark:backdrop-blur-sm dark:hover:border-white/20 dark:hover:shadow-lg dark:hover:shadow-blue-500/20"
              >
                {/* Arrow icon in top-right corner */}
                <div className="absolute right-4 top-4 opacity-40 transition-opacity group-hover:opacity-100">
                  <svg
                    className="w-5 h-5 text-slate-600 dark:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17L17 7M7 7h10v10"
                    />
                  </svg>
                </div>

                {/* Icon Circle */}
                <div className={`${iconConfig.color} mb-4 flex h-12 w-12 items-center justify-center rounded-full`}>
                  {iconConfig.icon}
                </div>

                {/* Title with Badge */}
                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  {feature.badge && (
                    <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                      {feature.badge}
                    </span>
                  )}
                </div>

                {/* Subtitle */}
                <p className="mb-2 text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {feature.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
