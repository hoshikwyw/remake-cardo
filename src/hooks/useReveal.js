import { useEffect } from "react"

const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

function useReveal() {
    useEffect(() => {
        const elements = Array.from(document.querySelectorAll(".reveal"))
        if (!elements.length) return

        if (prefersReducedMotion()) {
            elements.forEach((element) => element.classList.add("is-visible"))
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.2 }
        )

        elements.forEach((element) => observer.observe(element))

        return () => observer.disconnect()
    }, [])
}

export default useReveal
