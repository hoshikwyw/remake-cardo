import { useState } from "react"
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
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 text-slate-900 dark:text-white transition-all duration-300 backdrop-blur-lg backdrop-saturate-150 bg-white/90 dark:bg-transparent border-b border-slate-200/50 dark:border-transparent"
    >
      <div className="relative z-10 flex items-center justify-between max-w-6xl gap-4 px-4 py-5 mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <img
            src={logoImage}
            alt={nav.brand || "CARDO"}
            className="h-8 w-auto"
          />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="items-center hidden gap-6 text-sm text-slate-600 dark:text-white/70 md:flex flex-1 justify-center">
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

        {/* Right Side: Desktop Controls & Mobile Burger */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-3">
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

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            className="md:hidden relative flex flex-col justify-center items-center w-10 h-10 rounded-md transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`absolute block h-[2px] w-5 bg-slate-900 dark:bg-white transition-all duration-300 ease-in-out ${
                isMenuOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute block h-[2px] w-5 bg-slate-900 dark:bg-white transition-all duration-300 ease-in-out ${
                isMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
            />
            <span
              className={`absolute block h-[2px] w-5 bg-slate-900 dark:bg-white transition-all duration-300 ease-in-out ${
                isMenuOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <nav
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-lg border-b border-slate-200/50 dark:border-white/10 transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen
            ? "max-h-screen opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-1">
          {nav.items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left px-4 py-3 text-base font-medium text-slate-700 dark:text-white/90 transition-colors hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/50 rounded-lg"
            >
              {item}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-slate-200/50 dark:border-white/10 space-y-3">
            <div className="px-4">
              <LanguageSwitcher
                value={language}
                onChange={onLanguageChange}
                options={languageOptions}
                label={nav.languageLabel}
              />
            </div>
            <div className="px-4">
              <ThemeToggle
                theme={theme}
                onToggle={onThemeToggle}
                labelLight={nav.themeLight}
                labelDark={nav.themeDark}
                ariaLabel={nav.themeAria}
              />
            </div>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="w-full mx-4 px-4 py-2.5 text-sm font-semibold text-white transition rounded-md shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 shadow-blue-500/30 hover:from-blue-400 hover:to-indigo-500 active:scale-[0.98]"
            >
              {nav.cta}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
