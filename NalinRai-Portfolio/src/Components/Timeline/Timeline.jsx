import React from 'react'
import './Timeline.css'

const Timeline = () => {
  const events = [
    {
      year: '1982-1983',
      title: 'High School',
      organization: 'Kendriya Vidyalaya',
      description: 'Completed high school education.',
      type: 'education'
    },
    {
      year: '1985-1992',
      title: 'M.Phil in History & Undergraduate',
      organization: 'Allahabad University',
      description: 'Pursued higher education while working with NGOs on women empowerment and documentation of Allahabad\'s role in Indian freedom struggle. Awarded scholarship from Ministry of Youth Affairs.',
      type: 'education'
    },
    {
      year: '1989-Present',
      title: 'Chief Volunteer',
      organization: 'Poorva Society',
      description: 'Over 37 years of volunteer work focused on economic empowerment of poor and destitute women through food processing initiatives. Chief motivator and researcher on poverty alleviation and women empowerment programs.',
      type: 'volunteer'
    },
    {
      year: '1993-1994',
      title: 'Certificate Course',
      organization: 'National Museum, New Delhi',
      description: 'Certificate in Appreciation of Indian Art and Culture. Grade: A',
      type: 'education'
    },
    {
      year: '1993-1995',
      title: 'M.Phil in History',
      organization: 'Delhi University',
      description: 'Pursued research on dietary habits and sociological relations in India. Taught history in various colleges while studying. UGC Fellow and Junior Research Fellow.',
      type: 'education'
    },
    {
      year: '1993-1996',
      title: 'Freelance Writer',
      organization: 'Financial Express, Hindustan Times, Science Reporter',
      description: 'Wrote over 500 articles on habitat, gender issues, economics, business, art, culture, and technology in both English and Hindi.',
      type: 'career'
    },
    {
      year: '1995-1996',
      title: 'Correspondent',
      organization: 'Dalal Street Journal & IS Computers World',
      description: 'Industry-specific research and reporting on IT developments in the development sector, including IT implementation in Tihar Jail and forest resource mapping.',
      type: 'career'
    },
    {
      year: '1996-Present',
      title: 'NABARD - Assistant General Manager',
      organization: 'National Bank for Agriculture and Rural Development',
      description: 'Over 29 years in development finance. Held multiple roles including Manager (Policy Division) and District In Charge. Leadership in skill development, microfinance, and rural development across India.',
      type: 'career'
    },
    {
      year: '2010-2017',
      title: 'District In Charge',
      organization: 'NABARD - Amritsar/Ludhiana',
      description: 'Oversaw all developmental and promotional functions. Delivered 2000+ lectures on development. Managed teams of 300+ members including FPOs and Women SHGs. Received letter of appreciation from UN Media.',
      type: 'career'
    },
    {
      year: '2010-Present',
      title: 'Chief Mentor & Motivator',
      organization: 'Bone Marrow Registry, Punjab',
      description: 'Over 16 years of social awareness work. Creating veritable insight into social problems faced by communities through mentoring and motivation.',
      type: 'volunteer'
    },
    {
      year: '2018-2024',
      title: 'PhD in Economics',
      organization: 'Jain University',
      description: 'Doctor of Philosophy in Economics. Grade: A. Research on "Farmer\'s Collectives: Impact on Indian Agriculture" with comparative study of Karnataka and Punjab. Published research papers and received best paper award.',
      type: 'education'
    }
  ]

  return (
    <section className="timeline-section" id="timeline" data-reveal>
      <div className="timeline-container">
        <p className="section-label">Career Journey</p>
        <h2>Dr. Nalin Rai's Timeline</h2>
        <p className="timeline-intro">
          A unique journey spanning academia, journalism, and development practice across three decades.
        </p>

        <div className="timeline">
          {events.map((event, index) => (
            <div key={index} className={`timeline-event ${event.type}`}>
              <div className="timeline-marker">
                <div className="timeline-dot" />
              </div>
              <div className="timeline-content">
                <span className="timeline-year">{event.year}</span>
                <h3>{event.title}</h3>
                <p className="timeline-org">{event.organization}</p>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline
