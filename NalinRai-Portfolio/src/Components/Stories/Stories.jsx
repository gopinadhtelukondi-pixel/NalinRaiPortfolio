import React from 'react'
import './Stories.css'
import { stories } from './data'

const Stories = () => {
  const featuredStories = stories.filter((story) => story.featured)
  const otherStories = stories.filter((story) => !story.featured)

  return (
    <section className="stories-section" id="stories" data-reveal>
      <div className="stories-inner">
        <p className="section-label">Development Stories</p>
        <h2>Impact that emerges from real-world rural development work</h2>
        <p className="stories-intro">
          A selection of projects and case studies that reflect Dr. Nalin Rai's work in climate resilience, FPO development, social empowerment, and grassroots transformation.
        </p>

        <div className="stories-featured">
          {featuredStories.map((story) => (
            <article key={story.id} className="story-card featured">
              <div className="story-image">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="story-content">
                <span className="story-category">{story.category}</span>
                <h3>{story.title}</h3>
                <p className="story-meta">{story.location} · {story.year}</p>
                <p>{story.description}</p>
                <p className="story-impact">Impact: {story.impact}</p>
                <a className="story-link" href={story.url} target="_blank" rel="noreferrer">
                  Read case study
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="stories-grid">
          {otherStories.map((story) => (
            <article key={story.id} className="story-card">
              <div className="story-image small">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="story-content">
                <span className="story-category">{story.category}</span>
                <h3>{story.title}</h3>
                <p className="story-meta">{story.location} · {story.year}</p>
                <p>{story.description}</p>
                <a className="story-link" href={story.url} target="_blank" rel="noreferrer">
                  Read case study
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stories
