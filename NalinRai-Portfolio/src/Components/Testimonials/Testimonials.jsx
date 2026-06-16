import React from 'react'
import './Testimonials.css'
import { testimonials } from './data'

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials" data-reveal>
      <div className="testimonials-inner">
        <p className="section-label">Testimonials</p>
        <h2>Voices from collaborators, students, and partners</h2>
        <p className="testimonials-intro">
          Stories from those who have worked with Dr. Nalin Rai, reflecting the value of his leadership, mentorship, and transformational rural development practice.
        </p>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.id} className="testimonial-card">
              <p className="testimonial-quote">“{item.quote}”</p>
              <div className="testimonial-meta">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </div>
                <span className="testimonial-source">{item.source}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
