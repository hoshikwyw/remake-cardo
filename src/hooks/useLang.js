import { useEffect, useState } from "react"

function useLang() {
  const [language, setLanguage] = useState("en")

  useEffect(() => {
    const storedLanguage = localStorage.getItem("app_lang")
    if (storedLanguage && ["en", "ko", "mn"].includes(storedLanguage)) {
      setLanguage(storedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("app_lang", language)
    document.documentElement.lang = language
  }, [language])

  return { language, setLanguage }
}

export default useLang
