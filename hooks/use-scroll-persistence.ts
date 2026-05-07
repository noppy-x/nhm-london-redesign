"use client"

const SCROLL_KEY = 'nhm-scroll-position'

export function saveScrollPosition() {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(SCROLL_KEY, window.scrollY.toString())
  }
}

export function restoreScrollPosition() {
  if (typeof window !== 'undefined') {
    const saved = sessionStorage.getItem(SCROLL_KEY)
    if (saved) {
      const scrollY = parseInt(saved, 10)
      // Use setTimeout to ensure DOM is ready
      setTimeout(() => {
        window.scrollTo(0, scrollY)
      }, 100)
      // Clear after restoring
      sessionStorage.removeItem(SCROLL_KEY)
    }
  }
}

export function clearScrollPosition() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(SCROLL_KEY)
  }
}
