function CTA({ cta }) {
  return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-indigo-50 px-6 py-12 text-center text-slate-900 shadow-2xl shadow-blue-200/40 dark:border-white/10 dark:from-slate-950 dark:via-slate-950 dark:to-blue-900 dark:text-white dark:shadow-blue-900/40">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
          {cta.label}
        </span>
        <h2 className="mt-4 whitespace-pre-line text-3xl font-semibold sm:text-4xl text-slate-900 dark:text-white">
          {cta.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          {cta.description}
        </p>
        <button
          type="button"
          className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
        >
          {cta.button}
        </button>
      </div>
    </section>
  )
}

export default CTA
