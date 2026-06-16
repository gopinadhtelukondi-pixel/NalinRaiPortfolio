import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer-section" data-reveal>
      <div className="footer-inner">
        <div className="footer-branding">
          <h3>Dr. Nalin Rai</h3>
          <p>Rural development, climate adaptation, and cooperative leadership.</p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Quick links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#timeline">Timeline</a></li>
              <li><a href="#publications">Publications</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><a href="mailto:info@nalinrai.org">Email</a></li>
              <li><a href="https://www.linkedin.com/in/dr-nalin-rai-033aa84" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://www.twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Dr. Nalin Rai. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
