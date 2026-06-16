import React from 'react'
import './Publications.css'
import { publications } from './data'

const Publications = () => {
  const featured = publications.filter((item) => item.featured)
  const regular = publications.filter((item) => !item.featured)

  return (
    <section className="publications-section" id="publications" data-reveal>
      <div className="publications-inner">
        <p className="section-label">Publications</p>
        <h2>Books, research papers and feature articles</h2>
        <p className="publications-intro">
          A curated selection of Dr. Nalin Rai's published work across books, research and journalism.
        </p>

        <div className="publication-group">
          {featured.map((item) => (
            <article key={item.id} className="publication-card featured">
              <div className="publication-meta">
                <span className="publication-type">{item.type}</span>
                <span className="publication-year">{item.year}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="publication-publisher">{item.publisher}</p>
              <p>{item.description}</p>
              <a className="publication-link" href={item.url} target="_blank" rel="noreferrer">
                View publication
              </a>
            </article>
          ))}
        </div>

        <div className="publication-grid">
          {regular.map((item) => (
            <article key={item.id} className="publication-card">
              <div className="publication-meta">
                <span className="publication-type">{item.type}</span>
                <span className="publication-year">{item.year}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="publication-publisher">{item.publisher}</p>
              <p>{item.description}</p>
              <a className="publication-link" href={item.url} target="_blank" rel="noreferrer">
                Read more
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Publications
