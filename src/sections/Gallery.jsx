function Gallery({ gallery, images }) {
    const firstRow = images.slice(0, 4)
    const secondRow = images.slice(4)

    return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto max-w-6xl text-center text-slate-900 dark:text-white">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                    {gallery.label}
                </span>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                    {gallery.title}
                </h2>
        <p className="mt-2 whitespace-pre-line text-lg text-slate-600 dark:text-slate-300">
                    {gallery.subtitle}
                </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                    {gallery.description}
                </p>
                <button
                    type="button"
                    className="mt-6 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                >
                    {gallery.cta}
                </button>
                <div className="relative mt-10">
          <div className="absolute bottom-0 left-0 top-0 w-20 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent dark:from-black dark:via-black/80" />
          <div className="absolute bottom-0 right-0 top-0 w-20 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent dark:from-black dark:via-black/80" />
                    <div className="space-y-4">
            <div className="scroll-row rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-blue-200/40 dark:border-white/10 dark:bg-slate-950/60 dark:shadow-blue-900/40">
                            <div className="scroll-track">
                                {[...firstRow, ...firstRow].map((image, index) => (
                                    <div
                                        key={`${image}-${index}`}
                    className="min-w-[240px] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950/70"
                                    >
                                        <img
                                            src={image}
                                            alt={gallery.title}
                                            className="h-[312px] w-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
            <div className="scroll-row rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-blue-200/40 dark:border-white/10 dark:bg-slate-950/60 dark:shadow-blue-900/40">
                            <div className="scroll-track reverse">
                                {[...secondRow, ...secondRow].map((image, index) => (
                                    <div
                                        key={`${image}-${index}`}
                    className="min-w-[240px] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950/70"
                                    >
                                        <img
                                            src={image}
                                            alt={gallery.title}
                                            className="h-[312px] w-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Gallery
