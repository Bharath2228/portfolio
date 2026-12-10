import React, { useEffect, useState } from 'react'
import './scrollup.css'

const ScrollUp = () => {
    const [show, setShow] = useState(false)

    // Appears once the visitor is past the first screen, on every page.
    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <button
            type="button"
            aria-label="Back to top"
            className={`scrollup${show ? ' scrollup--show' : ''}`}
            tabIndex={show ? 0 : -1}
            onClick={() => window.scrollTo({ top: 0 })}
        >
            <i className="uil uil-arrow-up" aria-hidden="true"></i>
        </button>
    )
}

export default ScrollUp
