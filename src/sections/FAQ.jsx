function FAQ({ faq }) {
  return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-slate-900 dark:text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            {faq.label}
          </span>
          <h2 className="mt-4 whitespace-pre-line text-3xl font-semibold sm:text-4xl">
            {faq.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {faq.description}
          </p>
        </div>
        <div className="space-y-3">
          {faq.items.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-900 shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:text-white dark:shadow-blue-900/30"
            >
              <span>{item}</span>
              <span className="text-xl text-slate-400 dark:text-slate-400">
                +
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
