import LanguageSwitcher from "../components/LanguageSwitcher"
import ThemeToggle from "../components/ThemeToggle"
import logoImage from "../assets/figma_images/Dbg88zjfzwi9vob9mabbnbk8taapng.png"

function Header({
  nav,
  language,
  onLanguageChange,
  languageOptions,
  theme,
  onThemeToggle,
}) {

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 text-slate-900 dark:text-white transition-all duration-300 backdrop-blur-lg backdrop-saturate-150 bg-white/90 dark:bg-transparent border-b border-slate-200/50 dark:border-transparent"
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between max-w-6xl gap-4 px-4 py-5 mx-auto">
        <div className="flex items-center gap-3">
          <img
            src={logoImage}
            alt={nav.brand || "CARDO"}
            className="h-8 w-auto"
          />
        </div>
        <nav className="items-center hidden gap-6 text-sm text-slate-600 dark:text-white/70 md:flex">
          {nav.items.map((item) => (
            <button
              key={item}
              type="button"
              className="transition hover:text-slate-900 dark:hover:text-white"
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageSwitcher
            value={language}
            onChange={onLanguageChange}
            options={languageOptions}
            label={nav.languageLabel}
          />
          <ThemeToggle
            theme={theme}
            onToggle={onThemeToggle}
            labelLight={nav.themeLight}
            labelDark={nav.themeDark}
            ariaLabel={nav.themeAria}
          />
          <button
            type="button"
            className="px-4 py-2 text-sm font-semibold text-white transition rounded-md shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/30 hover:from-blue-400 hover:to-indigo-500"
          >
            {nav.cta}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
