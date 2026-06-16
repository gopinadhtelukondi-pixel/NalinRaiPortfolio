import React from 'react'
import './index.css'
import portrait from '../../assets/nalin-about.jpg'

// Hero section for Dr. Nalin Rai portfolio
// Simple, responsive layout: text left / portrait right on desktop, stacked on mobile
const Hero = () => {
  return (
    <section className="hero-section" id="home" data-reveal>
      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-name">Dr. Nalin Rai</h1>
          <p className="hero-tag">Development Professional • Journalist • Academic • Author</p>

          <p className="hero-mission">
            Connecting history, economics, journalism, and grassroots development to
            create meaningful social impact.
          </p>

          <p className="hero-intro">
            Dr. Nalin Rai's career spans academia, journalism and development practice
            in India — blending research, storytelling and field work to inform policy
            and empower communities.
          </p>

          <div className="hero-ctas">
            <a className="btn primary" href="#about">Explore Journey</a>
            <a className="btn" href="#publications">Publications</a>
          </div>
        </div>

        <div className="hero-portrait" aria-hidden>
          <img src={portrait} alt="Dr. Nalin Rai portrait" />
        </div>
      </div>
    </section>
  )
}

export default Hero
