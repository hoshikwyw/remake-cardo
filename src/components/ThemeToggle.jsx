function ThemeToggle({ theme, onToggle, labelLight, labelDark, ariaLabel }) {
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200/50 dark:border-white/10 bg-white/80 dark:bg-white/5 p-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition hover:bg-slate-50 dark:hover:bg-white/10"
      aria-pressed={isDark}
      aria-label={ariaLabel}
    >
      <span className="">{isDark ? "🌙" : "☀️"}</span>
      <span>{isDark ? labelDark : labelLight}</span>
    </button>
  )
}

export default ThemeToggle
