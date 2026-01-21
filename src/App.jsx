import { useMemo } from "react"
import { assets, languageOptions, translations } from "./data/homeData"
import useReveal from "./hooks/useReveal"
import useTheme from "./hooks/useTheme"
import useLang from "./hooks/useLang"
import Header from "./sections/Header"
import Hero from "./sections/Hero"
import About from "./sections/About"
// import ImpactIntro from "./sections/ImpactIntro"
import Impact from "./sections/Impact"
import HowItWorks from "./sections/HowItWorks"
import Features from "./sections/Features"
import WhyCardo from "./sections/WhyCardo"
import Gallery from "./sections/Gallery"
import Solution from "./sections/Solution"
import Testimonials from "./sections/Testimonials"
import FAQ from "./sections/FAQ"
import CTA from "./sections/CTA"
import Footer from "./sections/Footer"

function App() {
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage } = useLang()

  useReveal()

  const content = useMemo(() => translations[language], [language])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-white">
      <Header
        nav={content.nav}
        language={language}
        onLanguageChange={setLanguage}
        languageOptions={languageOptions}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <Hero hero={content.hero} heroImage={assets.heroImage} />
      <About about={content.about} aboutImage={assets.aboutImage} />
      {/* <ImpactIntro /> */}
      <Impact
        impact={content.impact}
        images={[
          assets.impactCardOne,
          assets.impactCardTwo,
          assets.impactCardThree,
          assets.impactCardFour,
        ]}
      />
      <HowItWorks how={content.how} image={assets.howImage} />
      <Features
        features={content.features}
        images={[
          assets.featureOne,
          assets.featureTwo,
          assets.featureThree,
          assets.featureFour,
          assets.featureFive,
          assets.featureSix,
        ]}
      />
      <WhyCardo
        why={content.why}
        heroImage={assets.whyHero}
        cardImages={[assets.whyCardOne, assets.whyCardTwo]}
      />
      <Gallery
        gallery={content.gallery}
        images={[
          assets.galleryOne,
          assets.galleryTwo,
          assets.galleryThree,
          assets.galleryFour,
          assets.galleryFive,
          assets.gallerySix,
          assets.gallerySeven,
        ]}
      />
      <Solution
        solution={content.solution}
        images={{ left: assets.solutionLeft, right: assets.solutionRight }}
      />
      <Testimonials testimonials={content.testimonials} />
      <FAQ faq={content.faq} />
      <CTA cta={content.cta} />
      <Footer footer={content.footer} />
    </div>
  )
}

export default App
