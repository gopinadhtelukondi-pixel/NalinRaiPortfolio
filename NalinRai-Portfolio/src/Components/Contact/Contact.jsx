import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <section className="contact-section" id="contact" data-reveal>
      <div className="contact-inner">
        <p className="section-label">Contact</p>
        <h2>Let’s talk about how we can work together</h2>
        <p className="contact-intro">
          Reach out for speaking engagements, advisory relationships, research collaboration, or rural development partnerships.
        </p>

        <div className="contact-grid">
          <div className="contact-details-card">
            <h3>Contact details</h3>
            <p>Dr. Nalin Rai</p>
            <p>Senior Researcher &amp; Development Advisor</p>
            <div className="contact-detail-item">
              <span>Email</span>
              <a href="mailto:Contact@nalin.com">Contact@nalin.com</a>
            </div>
            <div className="contact-detail-item">
              <span>Phone</span>
              <a href="tel:+91 98724 18866">+91 98724 18866</a>
            </div>
            <div className="contact-detail-item">
              <span>Location</span>
              <p>Patna, Bihar, India</p>
            </div>
          </div>

          <form className="contact-form" action="mailto:Contact@nalin.com" method="post" encType="text/plain">
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="Your email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="6" placeholder="How can Dr. Rai help you?" required />
            </label>
            <button type="submit">Send message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
