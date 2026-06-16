import React, { useState, useEffect } from 'react'
import './MediaGallery.css'
import { mediaItems } from './data'

const MediaGallery = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const onKey = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') setIsOpen(false)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % mediaItems.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + mediaItems.length) % mediaItems.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  function openLightbox(i) {
    setIndex(i)
    setIsOpen(true)
  }

  function closeLightbox() {
    setIsOpen(false)
  }

  function prev() {
    setIndex((i) => (i - 1 + mediaItems.length) % mediaItems.length)
  }

  function next() {
    setIndex((i) => (i + 1) % mediaItems.length)
  }

  return (
    <section className="media-gallery-section" id="media" data-reveal>
      <div className="media-gallery-inner">
        <p className="section-label">Media Gallery</p>
        <h2>Visual stories from Dr. Nalin Rai’s work</h2>
        <p className="media-gallery-intro">
          A curated gallery of professional images that reflect publications, certifications, field work, and development impact.
        </p>

        <div className="media-gallery-grid">
          {mediaItems.map((item, i) => (
            <article key={item.id} className="media-card card-smooth">
              <div className="media-card-image" onClick={() => openLightbox(i)}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className="media-card-content">
                <span className="media-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="lightbox-overlay" role="dialog" aria-modal="true" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">×</button>
            <button className="lightbox-prev" onClick={prev} aria-label="Previous">‹</button>
            <img className="lightbox-img" src={mediaItems[index].image} alt={mediaItems[index].title} />
            <button className="lightbox-next" onClick={next} aria-label="Next">›</button>
            <div className="lightbox-caption">
              <h3>{mediaItems[index].title}</h3>
              <p>{mediaItems[index].caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default MediaGallery
