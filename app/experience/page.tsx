"use client"

import Link from "next/link"

function TRexLogo() {
  return (
    <svg width="48" height="36" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NHM London Logo">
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

export default function ExperiencePage() {
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center px-8"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* T-Rex Logo */}
      <div className="mb-8">
        <TRexLogo />
      </div>

      {/* Title */}
      <h1 
        className="font-display uppercase text-white text-center"
        style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.05em' }}
      >
        NHM London
      </h1>

      {/* Thin rule */}
      <div 
        className="my-6"
        style={{ width: '40px', height: '1px', backgroundColor: 'rgba(255,255,255,0.2)' }}
      />

      {/* Description */}
      <p 
        className="font-sans text-center"
        style={{ 
          fontSize: '14px', 
          fontWeight: 300, 
          color: 'rgba(255,255,255,0.5)', 
          maxWidth: '400px',
          lineHeight: 1.7
        }}
      >
        This is a concept redesign of the Natural History Museum London website.
      </p>

      {/* Credits */}
      <p 
        className="font-sans text-center"
        style={{ 
          fontSize: '12px', 
          fontWeight: 300, 
          color: 'rgba(255,255,255,0.35)',
          marginTop: '0.5rem'
        }}
      >
        Created with v0 by Vercel and ElevenLabs
      </p>

      {/* Designer credit */}
      <p 
        className="font-display text-white text-center"
        style={{ 
          fontSize: '13px', 
          fontWeight: 700, 
          letterSpacing: '0.1em',
          marginTop: '0.5rem'
        }}
      >
        Designed by Noppy-x
      </p>

      {/* Thin rule */}
      <div 
        className="my-8"
        style={{ width: '40px', height: '1px', backgroundColor: 'rgba(255,255,255,0.2)' }}
      />

      {/* Visit real NHM button */}
      <Link
        href="https://www.nhm.ac.uk"
        target="_blank"
        className="font-display uppercase transition-all duration-200 hover:bg-white hover:text-black"
        style={{ 
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.3)',
          color: 'white',
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.2em',
          padding: '12px 28px'
        }}
      >
        Visit the real NHM →
      </Link>

      {/* Back to experience link */}
      <Link
        href="/"
        className="font-display uppercase transition-colors duration-200 hover:text-white"
        style={{ 
          background: 'transparent',
          border: 'none',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.15em',
          marginTop: '1.5rem',
          cursor: 'pointer'
        }}
      >
        ← Back to experience
      </Link>
    </div>
  )
}
