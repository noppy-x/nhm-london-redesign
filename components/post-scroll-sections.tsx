"use client"

import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { useAudio } from "@/contexts/audio-context"
import { saveScrollPosition } from "@/hooks/use-scroll-persistence"

const NARRATOR_SCENE_5 = "/narrator-scene-5.mp3"

function TRexLogo() {
  return (
    <svg width="43" height="32" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NHM Logo">
      <path d="M6 22 C5 19 7 15 11 14 C15 13 20 13 25 12 C29 11 33 10 35 8 C37 7 38 5 37 3 C36 1 34 1 33 2" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M6 23 C5.5 20 7.5 16 11.5 15 C15.5 14 20.5 14 25.5 13 C29.5 12 33.5 11 35.5 9" stroke="white" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M33 2 C35 1 38 0 40 2 C42 4 41 7 39 8 C37 9 35 8 34 6 C33 4 33 2 33 2" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M33.5 2.5 C35.5 1.5 38.5 0.5 40 2.5 C41.5 4.5 40.5 7.5 38.5 8.5" stroke="white" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M33 6 C35 8 38 9 40 8" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M35 6 L34 8.5 M37 6 L36 8.5 M39 6 L38.5 8" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity="0.9"/>
      <circle cx="38.5" cy="3" r="1.5" stroke="white" strokeWidth="1.3"/>
      <path d="M37.5 2 L39.5 4 M39.5 2 L37.5 4" stroke="white" strokeWidth="0.8" opacity="0.5"/>
      <circle cx="38.5" cy="3" r="0.6" fill="white"/>
      <path d="M6 22 C4 23 2 24 2 26 C2 28 3 28 4 27" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M14 18 L12 22 M17 17 L15 21 M20 16 L18 20" stroke="white" strokeWidth="0.7" strokeLinecap="round" opacity="0.25"/>
      <path d="M12 21 L10 28 L9 31" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M12.5 21.5 L10.5 28.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.35"/>
      <path d="M10 29 L12 31" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M22 18 L21 25 L20 28" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M22.5 18.5 L21.5 25.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.35"/>
      <path d="M21 26 L23 28" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M32 9 C30 11 28 12 27 13" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M27 12 L25 14 M27 13 L26 15" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.7"/>
      <path d="M18 13 L17 11 L18 10 L19 11 M21 12.5 L20 10 L21 9 L22 10 M24 12 L23 9.5 L24 8.5 L25 9.5" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
    </svg>
  )
}

function DoodleWave() {
  return (
    <svg width="160" height="110" viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxHeight: '120px' }}>
      <path d="M5 55 C15 45 25 35 40 38 C55 41 60 52 75 50 C90 48 95 38 110 40 C125 42 130 52 145 50 C152 49 156 46 158 44" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.3"/>
      <path d="M2 70 C12 58 24 48 42 52 C60 56 65 68 82 65 C99 62 104 50 122 53 C140 56 148 66 158 62" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M2 72 C12 60 24 50 42 54 C60 58 65 70 82 67" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.25"/>
      <path d="M0 88 C14 72 28 60 50 65 C72 70 78 85 98 82 C118 79 124 65 144 68 C152 70 156 74 160 78" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M0 90 C14 74 28 62 50 67 C72 72 78 87 98 84" stroke="white" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.35"/>
      <circle cx="50" cy="65" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="98" cy="82" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="25" cy="76" r="1" fill="white" opacity="0.5"/>
      <circle cx="130" cy="70" r="1" fill="white" opacity="0.5"/>
      <path d="M98 82 C100 76 104 72 106 74" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5"/>
      <path d="M50 65 C52 58 56 55 58 57" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.5"/>
      <path d="M55 53 C55 51 57 50 57 52 C57 54 55 54 55 53Z" stroke="white" strokeWidth="1" fill="none" opacity="0.6"/>
      <path d="M103 70 C103 68 105 67 105 69 C105 71 103 71 103 70Z" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
      <path d="M14 82 L12 88 M22 79 L19 85 M30 76 L27 82" stroke="white" strokeWidth="0.6" strokeLinecap="round" opacity="0.2"/>
    </svg>
  )
}

function DoodleDiscoBall() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxHeight: '120px' }}>
      <line x1="60" y1="2" x2="60" y2="18" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="60.5" y1="2" x2="60.5" y2="18" stroke="white" strokeWidth="0.6" opacity="0.3"/>
      <circle cx="60" cy="62" r="40" stroke="white" strokeWidth="1.8"/>
      <circle cx="60" cy="62" r="40" stroke="white" strokeWidth="0.7" opacity="0.3" transform="translate(0.4 0.4)"/>
      <path d="M22 48 Q60 44 98 48" stroke="white" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M20 56 Q60 51 100 56" stroke="white" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M20 64 Q60 62 100 64" stroke="white" strokeWidth="1" fill="none" opacity="0.6"/>
      <path d="M20 72 Q60 74 100 72" stroke="white" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M22 80 Q60 83 98 80" stroke="white" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M60 22 Q64 62 60 102" stroke="white" strokeWidth="0.8" fill="none" opacity="0.5"/>
      <path d="M44 23 Q46 62 44 101" stroke="white" strokeWidth="0.8" fill="none" opacity="0.4"/>
      <path d="M76 23 Q74 62 76 101" stroke="white" strokeWidth="0.8" fill="none" opacity="0.4"/>
      <rect x="36" y="45" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.15" transform="rotate(-5 36 45)"/>
      <rect x="54" y="42" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.2"/>
      <rect x="72" y="45" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.15" transform="rotate(5 72 45)"/>
      <rect x="28" y="58" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.2" transform="rotate(-8 28 58)"/>
      <rect x="46" y="55" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.25"/>
      <rect x="66" y="55" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.25"/>
      <rect x="84" y="57" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.2" transform="rotate(6 84 57)"/>
      <rect x="36" y="68" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.2" transform="rotate(4 36 68)"/>
      <rect x="56" y="67" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.3"/>
      <rect x="74" y="68" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.2" transform="rotate(-4 74 68)"/>
      <rect x="43" y="79" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.15"/>
      <rect x="63" y="79" width="7" height="5" stroke="white" strokeWidth="1" fill="white" opacity="0.15"/>
      <path d="M95 40 L108 28 M105 55 L118 48 M98 72 L114 74" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
      <path d="M25 40 L12 28 M15 55 L2 48 M22 72 L6 74" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
      <path d="M108 28 L109 26 L110 28 L108 27 L110 27Z" fill="white" opacity="0.8"/>
      <path d="M2 48 L3 46 L4 48 L2 47 L4 47Z" fill="white" opacity="0.7"/>
      <path d="M88 14 L89 12 L90 14 L88 13 L90 13Z" fill="white" opacity="0.6"/>
      <path d="M20 118 C30 112 50 110 60 112 C70 114 90 112 100 118" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4"/>
      <path d="M38 116 L37 120 L36 122 M38 116 L39 121 L40 122 M38 116 L41 119" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
      <path d="M72 114 L71 118 L70 120 M72 114 L73 119 L74 120 M72 114 L75 117" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
    </svg>
  )
}

function DoodleWhale() {
  return (
    <svg width="180" height="110" viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxHeight: '120px' }}>
      <path d="M10 65 C20 55 35 45 55 42 C75 39 95 40 115 45 C130 49 140 55 148 60 C154 64 158 68 155 72 C150 78 140 75 128 70 C115 65 100 62 80 63 C60 64 40 70 25 75 C15 78 8 76 8 72 C8 68 9 67 10 65Z" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M10 65 C20 55 35 45 55 42 C75 39 95 40 115 45" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M25 72 C40 68 60 66 80 65 C100 64 120 66 135 70" stroke="white" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
      <path d="M95 42 C98 34 102 28 106 30 C108 32 106 40 105 45" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M95 42 C98 35 102 29 106 31" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M148 60 C158 52 168 46 172 50 C174 52 170 60 165 64 C161 67 156 66 152 66" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M148 62 C158 56 165 52 168 54 C170 56 167 62 163 65" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M165 64 C162 66 160 66 157 65" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M148 60 C158 53 167 47 171 51" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M55 60 C48 68 42 78 45 85 C47 89 52 87 58 80 C64 73 65 65 62 60" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M55 60 C48 69 43 79 46 86" stroke="white" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.35"/>
      <circle cx="38" cy="58" r="3" stroke="white" strokeWidth="1.5" fill="none"/>
      <circle cx="38" cy="58" r="1.2" fill="white"/>
      <circle cx="37" cy="57" r="0.5" fill="white" opacity="0.8"/>
      <path d="M12 68 C20 65 28 63 35 63" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.6"/>
      <ellipse cx="72" cy="40" rx="4" ry="2" stroke="white" strokeWidth="1.2" fill="none" opacity="0.7"/>
      <path d="M70 38 C68 30 66 22 68 16 C70 12 72 12 74 16 C76 20 76 28 74 38" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M70 38 C68 31 67 23 69 17" stroke="white" strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.35"/>
      <circle cx="64" cy="14" r="1.2" fill="white" opacity="0.6"/>
      <circle cx="76" cy="10" r="1" fill="white" opacity="0.5"/>
      <circle cx="69" cy="8" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="78" cy="16" r="1" fill="white" opacity="0.4"/>
      <circle cx="85" cy="52" r="1.5" stroke="white" strokeWidth="1" fill="none" opacity="0.4"/>
      <circle cx="110" cy="50" r="1.2" stroke="white" strokeWidth="1" fill="none" opacity="0.4"/>
      <circle cx="130" cy="57" r="1" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
      <path d="M30 62 L28 68 M45 58 L43 64 M60 56 L58 62" stroke="white" strokeWidth="0.6" strokeLinecap="round" opacity="0.2"/>
      <path d="M8 72 C4 74 2 78 4 80 C6 82 10 80 10 78" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.4"/>
    </svg>
  )
}

const exhibitions = [
  {
    title: "Jurassic Oceans: Monsters of the Deep",
    date: "Opens Friday 22 May · From £15",
    href: "/experience",
    illustration: <DoodleWave />,
  },
  {
    title: "Dino Disco for Kids",
    date: "Next on Friday 26 June at 19:00",
    href: "/experience",
    illustration: <DoodleDiscoBall />,
  },
  {
    title: "Hope the Blue Whale",
    date: "Hintze Hall · Always free",
    href: "/experience",
    illustration: <DoodleWhale />,
  },
]

function ExhibitionGridCard({
  title,
  date,
  href,
  illustration,
}: {
  title: string
  date: string
  href: string
  illustration: React.ReactNode
}) {
  return (
    <div className="flex flex-col border-b border-[rgba(255,255,255,0.08)] pb-6">
      <div 
        className="flex items-center justify-center border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] mb-4"
        style={{ height: '140px' }}
      >
        {illustration}
      </div>
      <h3 className="font-display text-[1rem] font-bold text-white leading-[1.3]">{title}</h3>
      <p className="font-sans text-[11px] font-light text-[rgba(255,255,255,0.5)] mt-[0.4rem] flex-1">{date}</p>
      <Link 
        href={href}
        onClick={saveScrollPosition}
        className="inline-block font-display text-[11px] font-medium text-white tracking-[0.1em] mt-3 hover:opacity-70 transition-opacity"
      >
        Book Tickets →
      </Link>
    </div>
  )
}

export function PostScrollSections() {
  const [fadeIn, setFadeIn] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const hasPlayedScene5 = useRef(false)
  const { isMuted, isUnlocked } = useAudio()

  useEffect(() => {
    const handleScroll = () => {
      // Calculate when to start fading in
      // Cinematic section is 500vh, scrollable range is 400vh (500vh - 100vh viewport)
      // Scene 4 occupies 75% to 100% of the scrollable range
      // Start fading in when user is 95% through Scene 4's zone
      const cinematicHeight = window.innerHeight * 5 // 500vh
      const cinematicEnd = cinematicHeight - window.innerHeight // 400vh scrollable
      const scene4Start = cinematicEnd * 0.75 // Scene 4 starts at 75%
      const scene4Range = cinematicEnd * 0.25 // Scene 4 is 25% of total
      const fadeStart = scene4Start + (scene4Range * 0.95) // Start at 95% of Scene 4
      const scrollY = window.scrollY
      
      if (scrollY > fadeStart) {
        // Fade in over the last 5% of Scene 4
        const fadeRange = cinematicEnd - fadeStart
        const progress = Math.min((scrollY - fadeStart) / fadeRange, 1)
        setFadeIn(progress)
      } else {
        setFadeIn(0)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // IntersectionObserver to trigger Scene 5 narrator when post-scroll becomes visible
  useEffect(() => {
    if (!sectionRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedScene5.current && !isMuted && isUnlocked) {
            hasPlayedScene5.current = true
            // Play after 1 second delay using direct Audio object
            setTimeout(() => {
              const audio = new Audio(NARRATOR_SCENE_5)
              audio.volume = 0.85
              audio.play().catch(() => {
                // Fail silently
              })
            }, 1000)
          }
        })
      },
      { threshold: 0.3 } // Trigger when 30% of the section is visible
    )

    observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [isMuted, isUnlocked])

  return (
    <div 
      ref={sectionRef}
      className="transition-opacity duration-[1500ms]"
      style={{ opacity: fadeIn }}
    >
      {/* Exhibitions Grid */}
      <section className="bg-[#0a0a0a] px-10 py-16">
        <p 
          className="uppercase mb-8"
          style={{ fontFamily: 'Mynerve, cursive', fontSize: '1rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.15em' }}
        >
          {"What's On"}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {exhibitions.map((exhibition) => (
            <ExhibitionGridCard
              key={exhibition.title}
              title={exhibition.title}
              date={exhibition.date}
              href={exhibition.href}
              illustration={exhibition.illustration}
            />
          ))}
        </div>
      </section>

      {/* Visit Band */}
      <section className="bg-[#111111] border-t border-[rgba(255,255,255,0.08)] px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <TRexLogo />
            <h3 className="font-display text-[1rem] font-bold text-white mt-4 mb-2">
              The Natural History Museum, London
            </h3>
            <p className="font-sans text-[12px] font-light text-[rgba(255,255,255,0.5)]">
              Cromwell Road, London SW7 5BD
            </p>
            <p className="font-sans text-[12px] font-light text-[rgba(255,255,255,0.5)]">
              Open daily 10:00–17:50
            </p>
          </div>
          <div>
            <Link
              href="/experience"
              onClick={saveScrollPosition}
              className="inline-block bg-white text-black font-display text-[0.75rem] font-bold uppercase tracking-[0.15em] px-7 py-3 hover:opacity-90 transition-opacity"
            >
              Get free entry ticket
            </Link>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-black border-t border-[rgba(255,255,255,0.06)] px-10 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-sans text-[11px] font-light text-[rgba(255,255,255,0.3)]">
            © The Trustees of the Natural History Museum, London
          </p>
          <div className="flex items-center gap-2 font-sans text-[11px] font-light text-[rgba(255,255,255,0.3)]">
            <Link href="/experience" onClick={saveScrollPosition} className="hover:text-white transition-colors">Privacy Notice</Link>
            <span>·</span>
            <Link href="/experience" onClick={saveScrollPosition} className="hover:text-white transition-colors">Terms</Link>
            <span>·</span>
            <Link href="/experience" onClick={saveScrollPosition} className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
