"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Lenis from "lenis"

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden bg-white">
        {/* Background Text */}
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <h1
            className="text-[28vw] font-bold tracking-tighter select-none"
            style={{
              WebkitTextStroke: "2px #00000015",
              color: "transparent",
            }}
          >
            TRTC
          </h1>
        </motion.div>

        {/* Character Illustrations */}
        <motion.div style={{ y: foregroundY }} className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-32 h-48 md:w-40 md:h-56 bg-black/5 backdrop-blur-sm border border-black/10" />
            ))}
          </div>
        </motion.div>

        {/* Headline */}
        <div className="absolute bottom-16 left-8 md:left-16 z-10">
          <AnimatedText text="Crafting Digital" className="text-5xl md:text-7xl font-bold" />
          <AnimatedText text="Legacies." className="text-5xl md:text-7xl font-bold" delay={0.2} />
        </div>
      </section>

      {/* Marquee Section */}
      <section className="border-y border-gray-200 bg-white overflow-hidden py-6">
        <Marquee />
      </section>

      {/* Services Section */}
      <section id="services" className="bg-neutral-50 scroll-mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-200">
          <ServiceCard
            number="01"
            title="Motion Graphics"
            description="Fluid animations that breathe life into brands"
          />
          <ServiceCard
            number="02"
            title="Creative Strategy"
            description="Bold campaigns that demand attention"
            className="border-y md:border-y-0 md:border-x border-gray-200"
          />
          <ServiceCard
            number="03"
            title="Digital Production"
            description="Precision execution from concept to delivery"
          />
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="bg-white py-24 md:py-32 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-8">
          <AnimatedText text="Featured Work" className="text-6xl md:text-8xl font-bold mb-20" />

          <FeaturedProject title="Brand Revolution" category="Motion Design" imagePosition="right" />
          <FeaturedProject title="Digital Manifesto" category="Creative Strategy" imagePosition="left" />
          <FeaturedProject title="Visual Identity" category="Brand Design" imagePosition="right" />
        </div>
      </section>

      <section id="about" className="bg-white py-32 border-t border-gray-200 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-8">
          <AnimatedText
            text="About TRTC"
            className="text-6xl md:text-8xl font-bold mb-12"
          />
          <p className="max-w-xl text-lg text-black/70">
            TRTC adalah media agency yang berfokus pada visual storytelling,
            motion design, dan strategi kreatif berbasis budaya digital.
          </p>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-[15vw] md:text-[20vw] font-bold tracking-tighter leading-none mb-16">TRTC</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/20 pt-12">
            <div>
              <h3 className="text-sm uppercase tracking-wider mb-4 text-white/60">Social</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white/60 transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white/60 transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white/60 transition-colors">
                    Behance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-wider mb-4 text-white/60">Address</h3>
              <p className="text-sm">
                Jakarta, Indonesia
                <br />
                Sudirman District
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-wider mb-4 text-white/60">Contact</h3>
              <p className="text-sm">
                hello@trtc.agency
                <br />
                +62 812 3456 7890
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-wider mb-4 text-white/60">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white/60 transition-colors text-sm">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white/60 transition-colors text-sm">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold">TRTC</div>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <a href="#work" className="hover:opacity-60 transition-opacity">
              Work
            </a>
          </li>
          <li>
            <a href="#services" className="hover:opacity-60 transition-opacity">
              Services
            </a>
          </li>
          <li>
            <a href="#about" className="hover:opacity-60 transition-opacity">
              About
            </a>
          </li>
        </ul>

        <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-black/80 transition-colors">
          Let's Talk
        </button>
      </nav>
    </header>
  )
}

function AnimatedText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const words = text.split(" ")

  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: delay + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-3"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

function Marquee() {
  return (
    <div className="flex whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 20, ease: "linear" }}
        className="flex gap-8"
      >
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span
              className="text-6xl md:text-8xl font-bold"
              style={{
                WebkitTextStroke: "1px #000",
                color: "transparent",
              }}
            >
              MEDIA
            </span>
            <span className="text-2xl">•</span>
            <span
              className="text-6xl md:text-8xl font-bold"
              style={{
                WebkitTextStroke: "1px #000",
                color: "transparent",
              }}
            >
              CREATIVE
            </span>
            <span className="text-2xl">•</span>
            <span
              className="text-6xl md:text-8xl font-bold"
              style={{
                WebkitTextStroke: "1px #000",
                color: "transparent",
              }}
            >
              ANIMATION
            </span>
            <span className="text-2xl">•</span>
            <span
              className="text-6xl md:text-8xl font-bold"
              style={{
                WebkitTextStroke: "1px #000",
                color: "transparent",
              }}
            >
              STRATEGY
            </span>
            <span className="text-2xl">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function ServiceCard({
  number,
  title,
  description,
  className = "",
}: {
  number: string
  title: string
  description: string
  className?: string
}) {
  const ref = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative p-12 md:p-16 cursor-pointer transition-colors duration-500 ${className}`}
      style={{ backgroundColor: isHovered ? "#000" : "transparent" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className={`text-sm mb-4 transition-colors duration-500 ${isHovered ? "text-white/60" : "text-black/60"}`}>
          {number}
        </div>
        <h3
          className={`text-4xl md:text-5xl font-bold mb-4 transition-colors duration-500 ${isHovered ? "text-white" : "text-black"}`}
        >
          {title}
        </h3>
        <p className={`text-lg mb-8 transition-colors duration-500 ${isHovered ? "text-white/80" : "text-black/60"}`}>
          {description}
        </p>
        <ArrowRight className={`w-8 h-8 transition-colors duration-500 ${isHovered ? "text-white" : "text-black"}`} />
      </motion.div>

      {isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute top-1/2 right-8 w-48 h-48 bg-white/10 backdrop-blur-sm border border-white/20"
        />
      )}
    </motion.div>
  )
}

function FeaturedProject({
  title,
  category,
  imagePosition,
}: {
  title: string
  category: string
  imagePosition: "left" | "right"
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-200px" })

  return (
    <motion.div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center ${imagePosition === "left" ? "md:grid-flow-dense" : ""}`}
    >
      <motion.div
        initial={{ opacity: 0, x: imagePosition === "right" ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={imagePosition === "left" ? "md:col-start-2" : ""}
      >
        <div className="text-sm uppercase tracking-wider mb-4 text-black/60">{category}</div>
        <h3 className="text-5xl md:text-7xl font-bold mb-6">{title}</h3>
        <button className="border border-black px-8 py-3 hover:bg-black hover:text-white transition-colors">
          View Project
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05 }}
        className={`aspect-[4/3] bg-black/5 border border-gray-200 ${imagePosition === "left" ? "md:col-start-1 md:row-start-1" : ""}`}
      />
    </motion.div>
  )
}

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === "A" || target.tagName === "BUTTON") {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener("mousemove", updateMousePosition)
    document.addEventListener("mouseover", handleMouseOver)

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      document.removeEventListener("mouseover", handleMouseOver)
    }
  }, [])

  return (
    <motion.div
      className="hidden md:block fixed top-0 left-0 w-4 h-4 bg-black rounded-full pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: mousePosition.x - 8,
        y: mousePosition.y - 8,
        scale: isHovering ? 2 : 1,
      }}
      transition={{ type: "spring", damping: 30, stiffness: 200 }}
    />
  )
}

function useState<T>(initialValue: T): [T, (value: T) => void] {
  const [state, setState] = React.useState<T>(initialValue)
  return [state, setState]
}

import React from "react"
