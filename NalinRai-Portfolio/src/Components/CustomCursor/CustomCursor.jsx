import React, { useEffect, useRef } from 'react'
import './CustomCursor.css'

const CustomCursor = () => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function onMove(e) {
      el.style.left = e.clientX + 'px'
      el.style.top = e.clientY + 'px'
    }

    function onEnter() { el.classList.add('hover') }
    function onLeave() { el.classList.remove('hover') }

    document.addEventListener('mousemove', onMove)

    const hoverables = document.querySelectorAll('a, button, input, textarea, .card-smooth, .link-smooth')
    hoverables.forEach((h) => { h.addEventListener('mouseenter', onEnter); h.addEventListener('mouseleave', onLeave) })

    return () => {
      document.removeEventListener('mousemove', onMove)
      hoverables.forEach((h) => { h.removeEventListener('mouseenter', onEnter); h.removeEventListener('mouseleave', onLeave) })
    }
  }, [])

  return <div className="custom-cursor" ref={ref} aria-hidden />
}

export default CustomCursor
