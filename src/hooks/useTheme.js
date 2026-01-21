import { useEffect, useState } from "react"

function useTheme() {
  const [theme, setTheme] = useState("light")

  useEffect(() => {
    // Check localStorage first
    const storedTheme = localStorage.getItem("theme")
    if (storedTheme && (storedTheme === "light" || storedTheme === "dark")) {
      setTheme(storedTheme)
      return
    }
    // Fallback to system preference
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    setTheme(prefersDark ? "dark" : "light")
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"))
  }

  return { theme, toggleTheme }
}

export default useTheme
