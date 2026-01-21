function FeatureCard({ title, description, tags = [], badge, image, alt, index = 0 }) {
  const gradientId = `featureCardCurveGradient-${index}-${title?.replace(/\s+/g, '-') || index}`

  return (
    <article
      className="relative overflow-hidden rounded-2xl text-left w-full max-w-[460px] mx-auto aspect-[460/516]"
    >
      {/* Glassmorphism Card Container */}
      <div
        className="relative h-full w-full overflow-hidden rounded-2xl backdrop-blur-xl border border-slate-200/50 dark:border-white/10 bg-white/90 dark:bg-gradient-to-br dark:from-black/95 dark:to-slate-950/95"
        style={{
          boxShadow: "inset 0 1px 0 0 rgba(0, 0, 0, 0.05), inset 0 -1px 0 0 rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Glowing Blue Curve Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 460 516"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.9)" />
                <stop offset="30%" stopColor="rgba(59, 130, 246, 0.7)" />
                <stop offset="70%" stopColor="rgba(59, 130, 246, 0.8)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.4)" />
              </linearGradient>
            </defs>
            {/* Curved arc */}
            <path
              d="M100,100 Q200,60 300,120 Q380,180 380,220"
              stroke={`url(#${gradientId})`}
              fill="none"
              style={{
                filter: "blur(20px) drop-shadow(0 0 40px rgba(59, 130, 246, 0.9))",
                strokeWidth: 60,
              }}
            />
            {/* Small white dot indicator */}
            <circle
              cx="360"
              cy="180"
              r="4"
              fill="rgba(255, 255, 255, 0.9)"
              style={{
                filter: "drop-shadow(0 0 4px rgba(255, 255, 255, 0.8))",
              }}
            />
          </svg>
        </div>

        {/* Card Content Area */}
        <div className="relative z-10 flex h-full flex-col">
          {/* Top Section - Image with Blue Gradient Background */}
          <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-blue-600/40 via-blue-700/50 to-blue-800/40">
            {image && (
              <img
                src={image}
                alt={alt || title || "Feature card"}
                className="absolute inset-0 h-full w-full object-cover opacity-40"
                style={{
                  filter: "contrast(1.2) brightness(1.1)",
                }}
              />
            )}
            {/* Blue gradient overlay for luminosity */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-900/40" />

            {/* Hands Silhouette Holding the Card */}
            <div className="absolute -bottom-8 left-1/2 z-0 -translate-x-1/2 pointer-events-none">
              <svg
                width="200"
                height="80"
                viewBox="0 0 200 80"
                className="opacity-60"
              >
                {/* Thumb */}
                <path
                  d="M60,40 Q50,30 45,35 Q40,40 38,45 L35,65 Q33,70 40,72 Q50,74 55,70 L58,50 Q60,45 60,40 Z"
                  fill="rgba(0, 0, 0, 0.8)"
                />
                {/* Index finger */}
                <path
                  d="M120,40 Q130,30 135,35 Q140,40 142,45 L145,65 Q147,70 140,72 Q130,74 125,70 L122,50 Q120,45 120,40 Z"
                  fill="rgba(0, 0, 0, 0.8)"
                />
              </svg>
            </div>
          </div>

          {/* Bottom Section - Content Overlay */}
          <div className="relative space-y-4 rounded-b-xl bg-gradient-to-t from-white via-white/95 to-transparent dark:from-slate-950 dark:via-slate-950/95 dark:to-transparent px-6 py-6 backdrop-blur-sm">
            {badge && (
              <span className="absolute -top-3 left-6 rounded-md bg-blue-600 px-2.5 py-1 text-[10px] font-semibold uppercase text-white shadow-lg shadow-blue-600/50">
                {badge}
              </span>
            )}
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {title || "Feature Card"}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
              {description || "Feature description"}
            </p>
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200/50 dark:border-white/10 bg-slate-100/80 dark:bg-black/40 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-white backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default FeatureCard
