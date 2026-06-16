import { useState } from 'react'
import './index.css'

const Navbar = () => {
    const [open, setOpen] = useState(false)

    return (
        <header className="nav-header">
            <div className="nav-container">
                <a className="nav-brand" href="#home">Dr. Nalin Rai</a>

                <button
                    className={`nav-toggle ${open ? 'open' : ''}`}
                    aria-label="Toggle navigation"
                    onClick={() => setOpen((s) => !s)}
                >
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                </button>

                <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
                    <a href="#home" onClick={() => setOpen(false)}>Home</a>
                    <a href="#about" onClick={() => setOpen(false)}>About</a>
                    <a href="#publications" onClick={() => setOpen(false)}>Publications</a>
                    <a href="#media" onClick={() => setOpen(false)}>Media</a>
                    <a href="#contact" className="cta" onClick={() => setOpen(false)}>Contact</a>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
