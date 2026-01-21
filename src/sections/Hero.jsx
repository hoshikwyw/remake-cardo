import { useState, useRef, useEffect } from "react"
import businessCardImage from "../assets/figma_images/businessCard.jpg"
import logo1 from "../assets/figma_images/Ffx7akdwhywgtdziv6fqasw7n8png.png"
import logo2 from "../assets/figma_images/Qjyr5cney5ezda18lphjlbyszsypng.png"
import logo3 from "../assets/figma_images/Vniufjmssaxh18yjysusrixajgwpng.png"
import logo4 from "../assets/figma_images/Ytyqzwdekp9xjlqbwf8dmwnxwspng.png"

function Hero({ hero }) {
  const brandLogos = [logo1, logo2, logo3, logo4]

  const cardRef = useRef(null)
  const [transform, setTransform] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  })

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const mouseX = e.clientX - centerX
      const mouseY = e.clientY - centerY

      const rotateX = (mouseY / rect.height) * -10
      const rotateY = (mouseX / rect.width) * 10
      const scale = 1.02

      setTransform({ rotateX, rotateY, scale })
    }

    const handleMouseLeave = () => {
      setTransform({ rotateX: 0, rotateY: 0, scale: 1 })
    }

    card.addEventListener("mousemove", handleMouseMove)
    card.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      card.removeEventListener("mousemove", handleMouseMove)
      card.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <section className="reveal relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[120px] pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 text-slate-900 md:pt-32 md:pb-24 dark:border-white/10 dark:bg-black dark:bg-gradient-to-b dark:from-black dark:via-black dark:to-black dark:text-white">
      {/* Animated Blue Curved Line Background */}
      <div className="pointer-events-none absolute inset-0 overflow-visible" style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
        <svg
          className="absolute w-[200%] h-full"
          viewBox="0 0 4000 1000"
          preserveAspectRatio="none"
          style={{
            top: 0,
            left: "-50%",
            overflow: "visible",
          }}
        >
          <defs>
            {/* Light mode gradient - lighter blue */}
            <linearGradient id="blueGradientLight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
              <stop offset="20%" stopColor="rgba(59, 130, 246, 0.4)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.6)" />
              <stop offset="80%" stopColor="rgba(59, 130, 246, 0.4)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
            </linearGradient>
            {/* Dark mode gradient - dark blue (unchanged) */}
            <linearGradient id="blueGradientDark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(30, 64, 175, 0)" />
              <stop offset="20%" stopColor="rgba(30, 64, 175, 0.8)" />
              <stop offset="50%" stopColor="rgba(30, 64, 175, 1)" />
              <stop offset="80%" stopColor="rgba(30, 64, 175, 0.8)" />
              <stop offset="100%" stopColor="rgba(30, 64, 175, 0)" />
            </linearGradient>
          </defs>
          {/* Light mode path */}
          <path
            d="M4500,800 Q2500,-500 500,800 T-500,800"
            stroke="url(#blueGradientLight)"
            fill="none"
            className="animated-curve animated-curve-light"
            style={{
              filter: "blur(50px) drop-shadow(0 0 40px rgba(59, 130, 246, 0.5))",
            }}
          />
          {/* Dark mode path (unchanged) */}
          <path
            d="M4500,800 Q2500,-500 500,800 T-500,800"
            stroke="url(#blueGradientDark)"
            fill="none"
            className="animated-curve animated-curve-dark"
            style={{
              filter: "blur(50px) drop-shadow(0 0 40px rgba(30, 64, 175, 1))",
            }}
          />
        </svg>
      </div>

      {/* CSS Animation for width spreading */}
      <style>{`
        .animated-curve {
          stroke-width: 40;
          animation: spreadWidth 4s ease-in-out infinite;
        }
        .animated-curve-light {
          display: block;
        }
        .animated-curve-dark {
          display: none;
        }
        .dark .animated-curve-light {
          display: none;
        }
        .dark .animated-curve-dark {
          display: block;
        }
        .title-gradient {
          background-image: linear-gradient(90deg, rgb(15, 23, 42) 0%, rgba(15, 23, 42, 0.7) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }
        .dark .title-gradient {
          background-image: linear-gradient(90deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.3) 350%);
        }
        @keyframes spreadWidth {
          0%, 100% {
             stroke-width: 40;
             opacity: 0.6;
           }
           50% {
             stroke-width: 100;
             opacity: 1;
           }
        }
      `}</style>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-3 rounded-[10px] border border-slate-200/50 dark:border-white/15 bg-white/80 dark:bg-white/5 p-[6px] text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200 shadow-[0_0_20px_rgba(59,130,246,0.15)] backdrop-blur-sm">
            <span className="rounded-[6px] bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white">
              {hero.badge}
            </span>
            <span>{hero.badgeText}</span>
          </div>
          <h1 className="text-4xl font-semibold leading-tight whitespace-pre-line sm:text-5xl lg:text-6xl text-slate-900 dark:text-white">
            <span
              data-text-fill="true"
              className="framer-text title-gradient"
            >
              {hero.title}
            </span>
          </h1>
          <p className="max-w-xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
            {hero.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="px-5 py-3 text-sm font-semibold transition bg-white rounded-md shadow-lg text-slate-900 shadow-blue-900/30 hover:bg-slate-100 dark:bg-white dark:text-slate-900"
            >
              {hero.primaryCta}
            </button>
            <button
              type="button"
              className="px-5 py-3 text-sm font-semibold text-slate-700 dark:text-white transition border rounded-md shadow-sm border-slate-300 dark:border-white/20 bg-white/80 dark:bg-white/5 backdrop-blur-sm hover:border-slate-400 hover:bg-slate-50 dark:hover:border-white/30 dark:hover:bg-white/10"
            >
              {hero.secondaryCta}
            </button>
          </div>

          {/* Brand Logos Marquee */}
          <div className="marquee relative mt-8 w-full max-w-[400px] overflow-hidden py-4">
            {/* <div className="marquee-fade-left absolute left-0 top-0 z-10 h-full w-2 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent dark:from-[#0a0f1f]/30 dark:via-[#0a0f1f]/20 dark:to-transparent" /> */}
            {/* <div className="marquee-fade-right absolute right-0 top-0 z-10 h-full w-2 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent dark:from-[#0a0f1f]/30 dark:via-[#0a0f1f]/20 dark:to-transparent" /> */}
            <section
              className="flex w-full h-full max-w-full max-h-full items-center m-0 p-[10px] list-none opacity-100 overflow-hidden"
              style={{
                maskImage: "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 30%, rgb(0, 0, 0) 70%, rgba(0, 0, 0, 0) 100%)",
              }}
            >
              <ul className="relative flex flex-row items-center w-full h-full max-w-full max-h-full gap-10 p-0 m-0 list-none marquee-track">
                {[...brandLogos, ...brandLogos].map((logo, idx) => (
                  <li
                    key={idx}
                    className="flex-shrink-0"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <div
                      className="relative w-full h-full"
                      style={{ width: "80px", height: "80px", flexShrink: 0 }}
                    >
                      <div
                        className="w-full h-full opacity-100"
                        style={{ height: "100%", width: "100%", opacity: 1 }}
                      >
                        <div
                          className="absolute inset-0"
                          style={{
                            position: "absolute",
                            borderRadius: "inherit",
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                          }}
                        >
                          <img
                            decoding="auto"
                            src={logo}
                            alt={`Brand logo ${idx + 1}`}
                            className="block w-full h-full"
                            style={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              borderRadius: "inherit",
                              objectPosition: "center",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Business Card Container */}
        <div className="relative mx-auto lg:absolute lg:right-0 lg:bottom-0 w-full max-w-[440px] aspect-[440/243]">
          {/* Star Line Pattern - Top left, above card */}
          <div className="absolute z-0 pointer-events-none w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[200px] md:h-[200px] top-[-30px] sm:top-[-40px] md:top-[-52px] left-[-2px]">
            <img
              decoding="auto"
              width="200"
              height="201"
              src="https://framerusercontent.com/images/QMirkdl4WPEe5bmSFhvVcssWj4.svg?width=200&height=201"
              alt=""
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectPosition: "center",
                objectFit: "contain",
              }}
            />
          </div>

          {/* Diagonal guideline lines - Cross at point below starline, above card top-left corner */}
          {/* Line going up-left */}
          {/* Line going down-right */}
          {/* <div className="absolute z-0 overflow-visible pointer-events-none" style={{ top: "20px", left: "60px", width: "400px", height: "400px" }}>
            <div className="absolute top-0 left-0 h-px w-[250px] rotate-[-135deg] origin-top-left bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="absolute top-0 left-0 h-px w-[250px] rotate-[45deg] origin-top-left bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </div> */}


          {/* 3D Transform Container - Business Card */}
          <div
            ref={cardRef}
            className="absolute z-10 w-[240px] h-[136px] sm:w-[280px] sm:h-[159px] md:w-[320px] md:h-[182px] lg:w-[340px] lg:h-[193px] top-[30px] left-[50px] sm:top-[40px] sm:left-[70px] md:top-[50px] md:left-[100px] transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(500px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) scale3d(${transform.scale}, ${transform.scale}, 1)`,
              willChange: "transform",
            }}
          >
            {/* Container Wrapper */}
            <div className="relative w-full h-full">
              {/* Primary Container - Outer Border */}
              <div
                className="relative w-full h-full"
                style={{
                  borderBottomWidth: "1px",
                  borderColor: "rgba(255, 255, 255, 0.05)",
                  borderLeftWidth: "1px",
                  borderRightWidth: "1px",
                  borderStyle: "solid",
                  borderTopWidth: "1px",
                  background: "linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0%, rgba(153, 153, 153, 0.06) 100%)",
                  height: "100%",
                  width: "100%",
                  willChange: "transform",
                  borderRadius: "5px",
                  opacity: 1,
                  transform: "none",
                }}
              >
                {/* Border Layer - Inner Border */}
                <div
                  className="relative w-full h-full"
                  style={{
                    borderBottomWidth: "1px",
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    borderLeftWidth: "1px",
                    borderRightWidth: "1px",
                    borderStyle: "solid",
                    borderTopWidth: "1px",
                    borderRadius: "inherit",
                    opacity: 1,
                  }}
                >
                  {/* Fill Your Preview Layer */}
                  <div
                    className="relative w-full h-full overflow-hidden"
                    style={{
                      borderRadius: "1px",
                      opacity: 1,
                      position: "relative",
                    }}
                  >
                    {/* Background - Business Card Image */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        position: "absolute",
                        borderRadius: "inherit",
                        cornerShape: "inherit",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                      }}
                    >
                      <img
                        decoding="auto"
                        src={businessCardImage}
                        alt="Business Card"
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          borderRadius: "inherit",
                          cornerShape: "inherit",
                          objectPosition: "center",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
