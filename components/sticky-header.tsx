"use client"

import Link from "next/link"
import { useAudio } from "@/contexts/audio-context"
import { saveScrollPosition } from "@/hooks/use-scroll-persistence"

function IconSpeakerOn() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconSpeakerOff() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="23" y1="9" x2="17" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="17" y1="9" x2="23" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

export function StickyHeader() {
  const { isMuted, toggleMute } = useAudio()

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-12 px-6 flex items-center justify-between bg-[rgba(0,0,0,0.5)] backdrop-blur-[12px] border-b border-[rgba(255,255,255,0.12)]">
      <Link href="/" className="flex items-center gap-2.5 z-10">
        <svg width="32" height="24" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NHM London Logo">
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
        <span className="font-display text-[0.85rem] font-bold uppercase tracking-[0.03em] text-white">
          NHM London
        </span>
      </Link>
      <p 
        className="hidden lg:block absolute left-1/2 -translate-x-1/2"
        style={{ fontFamily: 'Mynerve, cursive', fontSize: '1rem', fontWeight: 400, fontStyle: 'normal', color: '#ffffff', letterSpacing: '0.02em' }}
      >
        Come curious, leave inspired.
      </p>
      <div className="flex items-center gap-4 z-10">
        <span className="hidden md:block font-sans text-[9px] font-normal uppercase tracking-[0.2em] text-white">
          Open daily 10:00–17:50
        </span>
        <button
          onClick={toggleMute}
          className="hover:opacity-70 transition-opacity"
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
        >
          {isMuted ? <IconSpeakerOff /> : <IconSpeakerOn />}
        </button>
        <Link
          href="/experience"
          onClick={saveScrollPosition}
          className="px-4 py-[7px] bg-white text-black font-display text-[0.7rem] font-bold uppercase tracking-[0.02em] hover:opacity-90 transition-opacity"
        >
          Get tickets
        </Link>
      </div>
    </div>
  )
}
