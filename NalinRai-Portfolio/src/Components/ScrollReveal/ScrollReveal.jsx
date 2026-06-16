import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    // track last scrollY to detect scroll direction
    let lastY = typeof window !== 'undefined' ? window.scrollY : 0

    const observer = new IntersectionObserver((entries) => {
      const currentY = window.scrollY
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target
          // add up or down reveal based on scroll direction
          if (currentY < lastY) {
            el.classList.add('enter-subtle-up')
          } else {
            el.classList.add('enter-subtle')
          }
          observer.unobserve(el)
        }
      })
      lastY = currentY
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' })

    // Observe all elements with data-reveal
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return null
}
