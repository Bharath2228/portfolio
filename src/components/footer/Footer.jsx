import React from 'react'
import './footer-bar.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer__inner">
                <p>&copy; {new Date().getFullYear()} Bharath Prakash</p>
                <nav className="footer__nav" aria-label="Footer">
                    <a href="https://github.com/Bharath2228" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/bharath-prakash-450596263/" target="_blank" rel="noreferrer">LinkedIn</a>
                    <a href="/#top">Back to top</a>
                </nav>
            </div>
        </footer>
    )
}

export default Footer
