"use client"

import { useState, useEffect } from "react"
import { CinematicScroll } from "@/components/cinematic-scroll"
import { PostScrollSections } from "@/components/post-scroll-sections"
import { StickyHeader } from "@/components/sticky-header"
import { EntryOverlay } from "@/components/entry-overlay"
import { AudioProvider } from "@/contexts/audio-context"
import { restoreScrollPosition } from "@/hooks/use-scroll-persistence"

export default function Home() {
  const [experienceStarted, setExperienceStarted] = useState(false)

  // Restore scroll position when returning from /experience
  useEffect(() => {
    restoreScrollPosition()
  }, [])

  return (
    <AudioProvider>
      <EntryOverlay onEnter={() => setExperienceStarted(true)} />
      <div className="bg-black">
        <StickyHeader />
        <CinematicScroll experienceStarted={experienceStarted} />
        <PostScrollSections />
      </div>
    </AudioProvider>
  )
}
