import { useEffect } from 'react'

const groups = [
  ['.section-heading', 'heading', 0],
  ['.about-grid > article', 'rise', 65],
  ['.skill-card', 'scale', 65],
  ['.project-item', 'rise', 85],
  ['.research-layout', 'scale', 0],
  ['.research-areas > div', 'rise', 55],
  ['.credential-card', 'slide', 70],
  ['.contact-card', 'rise', 75],
  ['.cv-card', 'scale', 0],
]

// Content stays visible without JS or IntersectionObserver support.
export default function MotionEffects() {
  useEffect(() => {
    const root = document.getElementById('main-content')
    if (!root || !('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets = new Set()
    let observer, projectObserver, activeCard = null
    let scanFrame = 0, pointerFrame = 0

    const resetCard = () => {
      if (!activeCard) return
      for (const property of ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y']) {
        activeCard.style.removeProperty(property)
      }
      activeCard = null
    }
    const leaveCards = () => {
      cancelAnimationFrame(pointerFrame)
      resetCard()
    }
    const moveLight = (event) => {
      const card = event.target.closest?.('.project-item, .skill-card')
      cancelAnimationFrame(pointerFrame)
      if (!card || !root.contains(card)) { resetCard(); return }
      const { clientX, clientY } = event
      pointerFrame = requestAnimationFrame(() => {
        if (activeCard !== card) resetCard()
        activeCard = card
        const bounds = card.getBoundingClientRect()
        if (!bounds.width || !bounds.height) return
        const x = Math.max(0, Math.min(bounds.width, clientX - bounds.left))
        const y = Math.max(0, Math.min(bounds.height, clientY - bounds.top))
        card.style.setProperty('--pointer-x', `${x}px`)
        card.style.setProperty('--pointer-y', `${y}px`)
        card.style.setProperty('--tilt-x', `${(0.5 - y / bounds.height) * 4}deg`)
        card.style.setProperty('--tilt-y', `${(x / bounds.width - 0.5) * 4}deg`)
      })
    }
    const scan = () => {
      for (const [selector, pattern, stagger] of groups) {
        root.querySelectorAll(selector).forEach((element, index) => {
          if (targets.has(element)) return
          targets.add(element)
          element.dataset.motion = pattern
          element.style.setProperty('--motion-delay', `${(index % 4) * stagger}ms`)
          element.style.setProperty('--motion-slide', index % 2 ? '8px' : '-8px')
          observer.observe(element)
        })
      }
    }
    const stop = () => {
      observer?.disconnect()
      projectObserver?.disconnect()
      cancelAnimationFrame(scanFrame)
      leaveCards()
      root.removeEventListener('pointermove', moveLight)
      root.removeEventListener('pointerleave', leaveCards)
      for (const element of targets) {
        element.classList.remove('motion-enter')
        delete element.dataset.motion
        element.style.removeProperty('--motion-delay')
        element.style.removeProperty('--motion-slide')
      }
      targets.clear()
    }
    const start = () => {
      stop()
      if (preference.matches) return
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('motion-enter')
          observer.unobserve(entry.target)
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })
      scan()
      // Watch filtering only; the typing animation does not need a rescan.
      const projects = root.querySelector('.projects-grid')
      if (projects) {
        projectObserver = new MutationObserver(() => {
          cancelAnimationFrame(scanFrame)
          scanFrame = requestAnimationFrame(scan)
        })
        projectObserver.observe(projects, { childList: true })
      }
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        root.addEventListener('pointermove', moveLight, { passive: true })
        root.addEventListener('pointerleave', leaveCards)
      }
    }
    start()
    preference.addEventListener('change', start)
    return () => { stop(); preference.removeEventListener('change', start) }
  }, [])
  return null
}
