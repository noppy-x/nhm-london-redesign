"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import Link from "next/link"
import { useAudio } from "@/contexts/audio-context"
import { saveScrollPosition } from "@/hooks/use-scroll-persistence"

const narrationAudio = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene1-new-Fs6AJtTH6SrASvjdF5azaSE118MSeX.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene2-new-hW6Q1vgVvzixwd1AEzhcOsALhGd8p0.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene3-new-OtsO8lE4oTJNMZNdOL8R8ATYaxPcTC.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene4-new-7OaP3U1NSeABoPc6wpjA97ZubyfchO.mp3",
]



const scenes = [
  {
    id: "scene1",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scene1-new-lHa51UBpvXc4hTGHqfR1iBbhl6jKer.mp4",
  },
  {
    id: "scene2",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scene2-wQz4YIHPJRD9sfXxHVnOMOv99oXeIB.mp4",
  },
  {
    id: "scene3",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scene3-drIea5gFbgMCd8DmT7pvypyuHcIup5.mp4",
  },
  {
    id: "scene4",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scene4-K9wDViClshDbNBs8P8exkdrgfSfjFV.mov",
  },
]

function IconPhotography() {
  return (
    <svg width="21" height="14" viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12 C3 11 3 10 4 9 C5 8 36 8 37 9 C38 10 38 28 37 29 C36 30 4 30 3 29 C2 28 3 13 4 12Z" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M4 12 C3.5 11.5 3.5 10.5 4.5 9.5 C5.5 8.5 35.5 8.5 36.5 9.5" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M14 8 C14 5 16 4 18 4 C20 4 22 5 22 8" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M14.5 8 C14.5 5.5 16.5 4.5 18 4.5 C19.5 4.5 21.5 5.5 21.5 8" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <circle cx="20" cy="20" r="7" stroke="white" strokeWidth="1.8"/>
      <circle cx="20" cy="20" r="7" stroke="white" strokeWidth="0.7" opacity="0.3" transform="translate(0.5 0.5)"/>
      <circle cx="20" cy="20" r="4" stroke="white" strokeWidth="1.2" opacity="0.7"/>
      <circle cx="20" cy="20" r="1.5" fill="white" opacity="0.9"/>
      <rect x="30" y="11" width="4" height="3" rx="0.5" stroke="white" strokeWidth="1.2" fill="none" opacity="0.7"/>
      <circle cx="8" cy="11" r="2" stroke="white" strokeWidth="1.2" fill="none" opacity="0.6"/>
      <path d="M16 16 C17 15 18 15 19 16" stroke="white" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.5"/>
    </svg>
  )
}

function IconVRGlasses() {
  return (
    <svg width="24" height="14" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 6 C2 4 4 3 8 3 L40 3 C44 3 46 4 46 6 L46 20 C46 23 44 25 40 25 C36 25 30 22 24 22 C18 22 12 25 8 25 C4 25 2 23 2 20 Z" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M2 6 C2 4.5 4 3.5 8 3.5 L40 3.5" stroke="white" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.35"/>
      <rect x="5" y="7" width="16" height="12" rx="2" stroke="white" strokeWidth="1.5" fill="none"/>
      <rect x="27" y="7" width="16" height="12" rx="2" stroke="white" strokeWidth="1.5" fill="none"/>
      <line x1="21" y1="13" x2="27" y2="13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="13" y1="7" x2="13" y2="19" stroke="white" strokeWidth="0.7" opacity="0.3"/>
      <line x1="5" y1="13" x2="21" y2="13" stroke="white" strokeWidth="0.7" opacity="0.3"/>
      <line x1="35" y1="7" x2="35" y2="19" stroke="white" strokeWidth="0.7" opacity="0.3"/>
      <line x1="27" y1="13" x2="43" y2="13" stroke="white" strokeWidth="0.7" opacity="0.3"/>
      <rect x="21" y="1" width="6" height="3" rx="1" stroke="white" strokeWidth="1.2" fill="none" opacity="0.6"/>
    </svg>
  )
}

function IconImmersiveWorld() {
  return (
    <svg width="14" height="14" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="16" stroke="white" strokeWidth="1.8"/>
      <circle cx="20" cy="20" r="16" stroke="white" strokeWidth="0.7" opacity="0.35" transform="translate(0.4 0.4)"/>
      <path d="M20 20 C22 18 24 17 24 20 C24 23 21 25 18 24 C15 23 13 20 14 17 C15 13 19 11 23 12" stroke="white" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      <path d="M23 12 C27 13 30 17 29 21 C28 26 24 29 19 28" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7"/>
      <circle cx="20" cy="20" r="2" fill="white" opacity="0.9"/>
      <path d="M10 8 L10.5 7 L11 8 L10 7.5 L11 7.5Z" fill="white" opacity="0.7"/>
      <path d="M30 32 L30.5 31 L31 32 L30 31.5 L31 31.5Z" fill="white" opacity="0.6"/>
      <circle cx="34" cy="12" r="1" fill="white" opacity="0.5"/>
      <circle cx="6" cy="28" r="1" fill="white" opacity="0.5"/>
      <path d="M20 4 L20 2 M32 8 L34 6 M36 20 L38 20 M32 32 L34 34 M20 36 L20 38 M8 32 L6 34 M4 20 L2 20 M8 8 L6 6" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>
    </svg>
  )
}

function ExhibitionCard({
  label,
  title,
  subtitle,
  cta,
  href,
  icon,
}: {
  label: string
  title: string
  subtitle: string
  cta: string
  href: string
  icon?: React.ReactNode
}) {
  return (
    <div className="w-[300px] bg-[rgba(0,0,0,0.55)] backdrop-blur-[12px] border-l-2 border-l-white border-t-0 border-r-0 border-b-0 p-6">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <p 
          className="uppercase"
          style={{ fontFamily: 'Mynerve, cursive', fontSize: '0.75rem', fontWeight: 400, color: '#ffffff', letterSpacing: '0.15em' }}
        >{label}</p>
      </div>
      <h3 className="font-display text-[1.25rem] font-semibold text-white leading-[1.25] tracking-[-0.01em] mb-1.5">{title}</h3>
      <p className="font-sans text-[11px] font-normal text-[rgba(255,255,255,0.5)] mb-4">{subtitle}</p>
      <Link
        href={href}
        onClick={saveScrollPosition}
        className="flex items-center justify-center w-full h-10 bg-white text-black font-display text-[9px] font-bold uppercase tracking-[0.18em] transition-opacity hover:opacity-90"
      >
        {cta}
      </Link>
    </div>
  )
}

export function CinematicScroll({ experienceStarted }: { experienceStarted: boolean }) {
  const [activeScene, setActiveScene] = useState(0)
  const [isPastCinematic, setIsPastCinematic] = useState(false)
  const [fadeOutProgress, setFadeOutProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const playedScenesRef = useRef<Set<number>>(new Set())
  const sceneTimerRef = useRef<NodeJS.Timeout | null>(null)
  const { isMuted, isUnlocked, playAudio, stopAudio, playAmbient, stopAmbient, stopAllAudio } = useAudio()

  const playNarration = useCallback((sceneIndex: number, immediate: boolean = false) => {
    if (playedScenesRef.current.has(sceneIndex) || isMuted) return
    
    // Mark as played
    playedScenesRef.current.add(sceneIndex)
    
    // Clear any existing timer
    if (sceneTimerRef.current) {
      clearTimeout(sceneTimerRef.current)
    }
    
    // Stop any currently playing audio first
    stopAudio()
    
    if (immediate) {
      // Play immediately (for Scene 1 on entry)
      playAudio(narrationAudio[sceneIndex])
    } else {
      // Play after 2 second delay (for subsequent scenes)
      sceneTimerRef.current = setTimeout(() => {
        playAudio(narrationAudio[sceneIndex])
      }, 2000)
    }
  }, [isMuted, playAudio, stopAudio])

  // Play Scene 1 narration immediately when experience starts (from entry overlay)
  useEffect(() => {
    if (experienceStarted && isUnlocked && activeScene === 0 && !playedScenesRef.current.has(0) && !isMuted) {
      // Play immediately - no delay
      playNarration(0, true)
      // Start ambient for Scene 1
      playAmbient(0)
    }
  }, [experienceStarted, isUnlocked, activeScene, isMuted, playNarration, playAmbient])

  // Play narration when scene changes (for scenes 2+)
  useEffect(() => {
    if (isUnlocked && activeScene > 0) {
      playNarration(activeScene)
    }
  }, [activeScene, playNarration, isUnlocked])

  // Play ambient audio when scene changes (including scrolling back to Scene 1)
  useEffect(() => {
    if (isUnlocked && !isMuted) {
      playAmbient(activeScene)
    }
  }, [activeScene, isUnlocked, isMuted, playAmbient])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (sceneTimerRef.current) {
        clearTimeout(sceneTimerRef.current)
      }
      stopAudio()
      stopAmbient()
    }
  }, [stopAudio, stopAmbient])

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      
      const containerHeight = containerRef.current.offsetHeight
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      
      // Total scrollable range within cinematic section
      // Container is 500vh, viewport is 100vh, so scrollable range is 400vh
      const cinematicScrollRange = containerHeight - windowHeight
      
      // Progress from 0 to 1 across the entire cinematic section
      const progress = Math.min(Math.max(scrollY / cinematicScrollRange, 0), 1)
      
      // Check if we've scrolled past the cinematic section
      const pastCinematic = scrollY >= cinematicScrollRange
      setIsPastCinematic(pastCinematic)
      
      // Stop all audio when entering post-scroll section
      if (pastCinematic) {
        stopAllAudio()
        return // Don't process scene changes when past cinematic
      }
      
      // Calculate fade out progress for Scene 4 transition
      // Scene 4 occupies 75% to 100% of overall progress
      // Only start fading when user is 95% through Scene 4's zone (at 98.75% overall)
      // Scene 4 progress: 0 at 75%, 1 at 100%
      const scene4Progress = progress >= 0.75 ? (progress - 0.75) / 0.25 : 0
      
      if (scene4Progress < 0.95) {
        setFadeOutProgress(0) // Keep Scene 4 at full opacity
      } else {
        // Fade from 0 to 1 over the last 5% of Scene 4
        setFadeOutProgress((scene4Progress - 0.95) / 0.05)
      }

      // Determine target scene based on scroll position (4 scenes)
      // Each scene occupies exactly 25% of the scroll range
      // Scene 1: 0% - 25% (progress 0 to 0.25)
      // Scene 2: 25% - 50% (progress 0.25 to 0.5)
      // Scene 3: 50% - 75% (progress 0.5 to 0.75)
      // Scene 4: 75% - 100% (progress 0.75 to 1.0)
      let targetScene: number
      if (progress < 0.25) {
        targetScene = 0
      } else if (progress < 0.5) {
        targetScene = 1
      } else if (progress < 0.75) {
        targetScene = 2
      } else {
        targetScene = 3
      }
      
      // Only update if scene changed to avoid unnecessary re-renders
      if (targetScene !== activeScene) {
        setActiveScene(targetScene)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial call
    return () => window.removeEventListener("scroll", handleScroll)
  }, [activeScene, stopAllAudio])

  return (
    <div className="relative" ref={containerRef}>
      {/* Scroll container - 500vh height (4 scenes x 125vh each) */}
      <div className="h-[500vh] relative">
        {/* Fixed viewport container - becomes absolute when past cinematic */}
        <div className={`${isPastCinematic ? 'absolute bottom-0' : 'fixed'} inset-x-0 ${isPastCinematic ? '' : 'top-0'} h-screen overflow-hidden`}>
          {/* Video backgrounds */}
          {scenes.map((scene, index) => (
            <div
              key={scene.id}
              className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
              style={{ 
                opacity: activeScene === index 
                  ? (index === 3 ? 1 - fadeOutProgress : 1) 
                  : 0 
              }}
            >
              <video
                src={scene.video}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
          
          {/* Gradient overlay at bottom of Scene 4 - bleeds into post-scroll */}
          <div 
            className="absolute inset-x-0 bottom-0 h-[40vh] pointer-events-none transition-opacity duration-500"
            style={{ 
              background: 'linear-gradient(to bottom, transparent 0%, #0a0a0a 100%)',
              opacity: activeScene === 3 ? 1 : 0
            }}
          />

          {/* Progress indicator dots - fixed position above card area */}
          <div 
            className="absolute bottom-[320px] right-8 flex flex-col gap-1.5 z-10 transition-opacity duration-500"
            style={{ opacity: 1 - fadeOutProgress }}
          >
            {scenes.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeScene === index ? "bg-white scale-125" : "bg-[rgba(255,255,255,0.3)]"
                }`}
              />
            ))}
          </div>

          {/* Scene 2 Overlay - Wildlife Photographer */}
          <div
            className={`absolute bottom-20 right-8 transition-opacity duration-500 ${
              activeScene === 1 ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <ExhibitionCard
              icon={<IconPhotography />}
              label="Photography"
              title="Wildlife Photographer of the Year"
              subtitle="Until Sunday 12 July 2026"
              cta="Book tickets"
              href="/experience"
            />
          </div>

          {/* Scene 3 Overlay - Hope the Blue Whale */}
          <div
            className={`absolute bottom-20 right-8 transition-opacity duration-500 ${
              activeScene === 2 ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <ExhibitionCard
              icon={<IconVRGlasses />}
              label="Mixed Reality"
              title="Visions of Nature"
              subtitle="Until October 2026"
              cta="Book Tickets"
              href="/experience"
            />
          </div>

          {/* Scene 4 Overlay - David Attenborough */}
          <div
            className={`absolute bottom-20 right-8 transition-opacity duration-500 ${
              activeScene === 3 ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <ExhibitionCard
              icon={<IconImmersiveWorld />}
              label="Immersive"
              title="Our Story with David Attenborough"
              subtitle="Until August 2026 · From £20"
              cta="Book tickets"
              href="/experience"
            />
          </div>

          {/* Scroll indicator */}
          <div
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-500 ${
              activeScene === 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            <span 
              className="font-display text-[13px] font-bold uppercase text-white"
              style={{ letterSpacing: '0.3em' }}
            >
              Scroll to explore
            </span>
            <svg 
              className="w-5 h-5 text-white animate-[bounce_1.5s_ease-in-out_infinite]" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
