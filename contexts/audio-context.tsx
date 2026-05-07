"use client"

import { createContext, useContext, useState, useRef, useCallback, ReactNode } from "react"

// Pre-generated ambient audio for each scene
const AMBIENT_AUDIO: Record<number, string> = {
  0: '/audio/fallback-scene1.mp3',
  1: '/audio/fallback-scene2.mp3',
  2: '/audio/fallback-scene3.mp3',
  3: '/audio/fallback-scene4.mp3',
}

// All narrator audio URLs for preloading
const ALL_NARRATOR_AUDIO = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene1-new-Fs6AJtTH6SrASvjdF5azaSE118MSeX.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene2-new-hW6Q1vgVvzixwd1AEzhcOsALhGd8p0.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene3-new-OtsO8lE4oTJNMZNdOL8R8ATYaxPcTC.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene4-new-7OaP3U1NSeABoPc6wpjA97ZubyfchO.mp3",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/narrator-scene-5-ARsnr7azRHJ2YLzN3j0BkgjlCfvknY.mp3",
]

interface AudioContextType {
  isMuted: boolean
  hasInteracted: boolean
  isUnlocked: boolean
  toggleMute: () => void
  unlockAudio: () => Promise<void>
  playAudio: (src: string) => void
  stopAudio: () => void
  playAmbient: (sceneIndex: number) => void
  stopAmbient: () => void
  stopAllAudio: () => void
  preloadedAudio: Map<string, HTMLAudioElement>
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false) // Default: unmuted
  const [hasInteracted, setHasInteracted] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const ambientRef = useRef<HTMLAudioElement | null>(null)
  const currentAmbientScene = useRef<number>(-1)
  const browserAudioContextRef = useRef<AudioContext | null>(null)
  const preloadedAudioRef = useRef<Map<string, HTMLAudioElement>>(new Map())

  const toggleMute = useCallback(() => {
    setHasInteracted(true)
    setIsMuted(prev => {
      const newMuted = !prev
      if (audioRef.current) {
        audioRef.current.muted = newMuted
      }
      if (ambientRef.current) {
        ambientRef.current.muted = newMuted
      }
      return newMuted
    })
  }, [])

  const unlockAudio = useCallback(async () => {
    // 1. Unlock browser AudioContext
    try {
      if (!browserAudioContextRef.current) {
        browserAudioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      }
      await browserAudioContextRef.current.resume()
    } catch {
      // AudioContext not supported, continue anyway
    }
    
    // 2. Preload all narrator audio files with a short timeout
    const preloadPromises = ALL_NARRATOR_AUDIO.map((src) => {
      return new Promise<void>((resolve) => {
        // Check if already preloaded
        if (preloadedAudioRef.current.has(src)) {
          resolve()
          return
        }
        
        let resolved = false
        const audio = new Audio()
        audio.preload = 'auto'
        
        const done = () => {
          if (resolved) return
          resolved = true
          preloadedAudioRef.current.set(src, audio)
          resolve()
        }
        
        audio.addEventListener('canplaythrough', done, { once: true })
        audio.addEventListener('loadeddata', done, { once: true })
        audio.addEventListener('error', done, { once: true })
        
        // Start loading
        audio.src = src
        
        // Timeout fallback after 2 seconds - don't block the experience
        setTimeout(done, 2000)
      })
    })
    
    await Promise.all(preloadPromises)
    
    setIsUnlocked(true)
    setHasInteracted(true)
  }, [])

  const playAudio = useCallback((src: string) => {
    if (isMuted) return
    
    // Stop and reset ALL previous narrator audio completely
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }

    const audio = new Audio(src)
    audio.volume = 0
    audioRef.current = audio

    audio.play().then(() => {
      setHasInteracted(true)
      // Fade in over 0.5s
      let vol = 0
      const fadeInterval = setInterval(() => {
        vol += 0.085
        if (vol >= 0.85) {
          audio.volume = 0.85
          clearInterval(fadeInterval)
        } else {
          audio.volume = vol
        }
      }, 50)
    }).catch(() => {
      // Autoplay blocked - fail silently
    })
  }, [isMuted])

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
  }, [])

  const playAmbient = useCallback((sceneIndex: number) => {
    if (isMuted || currentAmbientScene.current === sceneIndex) return
    
    const audioUrl = AMBIENT_AUDIO[sceneIndex]
    if (!audioUrl) return
    
    // IMMEDIATELY stop current ambient before starting new
    if (ambientRef.current) {
      ambientRef.current.pause()
      ambientRef.current.currentTime = 0
      ambientRef.current = null
    }
    
    currentAmbientScene.current = sceneIndex

    const ambient = new Audio(audioUrl)
    ambient.loop = true
    ambient.volume = 0
    ambient.muted = isMuted
    ambientRef.current = ambient

    ambient.play().then(() => {
      setHasInteracted(true)
      // Fade in over 0.5s to target volume 0.15
      let vol = 0
      const fadeIn = setInterval(() => {
        vol += 0.015 // Reach 0.15 in 10 steps over 0.5s
        if (vol >= 0.15) {
          ambient.volume = 0.15
          clearInterval(fadeIn)
        } else {
          ambient.volume = vol
        }
      }, 50)
    }).catch(() => {
      // Fail silently
    })
  }, [isMuted])

  const stopAmbient = useCallback(() => {
    if (ambientRef.current) {
      ambientRef.current.pause()
      ambientRef.current.currentTime = 0
      ambientRef.current = null
      currentAmbientScene.current = -1
    }
  }, [])

  const stopAllAudio = useCallback(() => {
    // Stop narrator audio
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    // Stop ambient audio
    if (ambientRef.current) {
      ambientRef.current.pause()
      ambientRef.current.currentTime = 0
      ambientRef.current = null
      currentAmbientScene.current = -1
    }
  }, [])

  return (
    <AudioContext.Provider value={{ isMuted, hasInteracted, isUnlocked, toggleMute, unlockAudio, playAudio, stopAudio, playAmbient, stopAmbient, stopAllAudio, preloadedAudio: preloadedAudioRef.current }}>
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider")
  }
  return context
}
