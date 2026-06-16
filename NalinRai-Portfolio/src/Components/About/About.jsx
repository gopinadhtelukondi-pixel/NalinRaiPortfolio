import React from 'react'
import './About.css'
import portrait from '../../assets/nalin-hero.png'

const About = () => {
  return (
    <section className="about-section" id="about" data-reveal>
      <div className="about-inner">
        <div className="about-photo">
          <img src={portrait} alt="Dr. Nalin Rai" />
        </div>

        <div className="about-content">
          <p className="section-label">About Dr. Nalin Rai</p>
          <h2>Who is Dr. Nalin Rai?</h2>

          <p>
            An accomplished development professional with over 25 years in development
            finance and a multi-dimensional career spanning academia, journalism and
            rural development. Based in Bangalore, he combines scholarship with field
            experience to shape stories and solutions around rural development, policy
            and social impact.
          </p>

          <p>
            He holds an M.Phil in History from Delhi University, pursued research in
            Economics, worked as a journalist covering business and social issues,
            and joined NABARD to advance rural development, microfinance, and human
            resource development across India. His approach blends research-oriented
            thinking with hands-on implementation and mentorship.
          </p>

          <div className="about-cards">
            <article className="about-card">
              <h3>🎓 Academia</h3>
              <p>M.Phil in History, Teaching & Research</p>
            </article>
            <article className="about-card">
              <h3>📰 Journalism</h3>
              <p>Financial Express, Dalal Street Journal</p>
            </article>
            <article className="about-card">
              <h3>🌾 Development</h3>
              <p>NABARD, Worked across India</p>
            </article>
          </div>

          <div className="about-facts">
            <p className="facts-title">Quick facts</p>
            <ul>
              <li>✓ Started writing in Class V</li>
              <li>✓ Edited an anthology during Allahabad University&apos;s centenary year</li>
              <li>✓ Worked from Himachal Pradesh to Mumbai, Punjab and Karnataka</li>
              <li>✓ Contributor to development stories and rural transformation</li>
            </ul>
          </div>

          <div className="about-expertise">
            <p className="facts-title">Expertise</p>
            <p>
              Development Finance • Microfinance • Human Resources Development •
              Mentoring & Leadership • Monitoring & Evaluation • Research & Analysis •
              Rural Banking • Knowledge Sharing • Cultural Heritage • Journalism
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
