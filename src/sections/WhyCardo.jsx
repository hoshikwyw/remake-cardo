function WhyCardo({ why, heroImage, cardImages }) {
  return (
    <section className="reveal bg-slate-50 px-4 py-16 dark:bg-black">
      <div className="mx-auto max-w-6xl space-y-8 text-slate-900 dark:text-white">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs uppercase tracking-widest text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            {why.label}
          </span>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            {why.title}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            {why.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {why.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-slate-800 dark:text-white"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-blue-900/30">
            <img
              src={heroImage}
              alt={why.cards[0].title}
              className="h-56 w-full object-cover"
            />
            <div className="space-y-4 px-6 py-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {why.cards[0].title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {why.cards[0].description}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                >
                  {why.cards[0].ctaPrimary}
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-200 bg-transparent px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-white/20 dark:bg-slate-800 dark:text-white dark:hover:border-white/30 dark:hover:bg-slate-700"
                >
                  {why.cards[0].ctaSecondary}
                </button>
              </div>
            </div>
          </article>
          <div className="grid gap-6">
            {why.cards.slice(1, 3).map((card, index) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-blue-900/30"
              >
                <img
                  src={cardImages[index]}
                  alt={card.title}
                  className="h-36 w-full object-cover"
                />
                <div className="space-y-3 px-5 py-5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    {card.badge ? (
                      <span className="rounded-full bg-blue-600 px-2 py-1 text-[10px] font-semibold uppercase text-white">
                        {card.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {why.cards.slice(3).map((card) => (
            <article
              key={card.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-blue-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-blue-900/30"
            >
              <div className="flex items-center gap-2">
                {card.badge ? (
                  <span className="rounded-full bg-blue-600 px-2 py-1 text-[10px] font-semibold uppercase text-white">
                    {card.badge}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyCardo
