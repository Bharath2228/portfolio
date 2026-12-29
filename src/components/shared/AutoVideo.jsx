import React, { useEffect, useRef, useState } from 'react'

// Plays by itself, muted, while it is on screen, and pauses when scrolled away.
// Nothing downloads before that. Visitors who ask their system for less motion
// get the poster and press play themselves. The player bar stays out of the picture
// until someone points at the video, taps it or reaches it with the keyboard.
const AutoVideo = ({ src, poster, alt, size: [width, height], className }) => {
    const videoRef = useRef(null)
    const [controls, setControls] = useState(false)
    const showControls = () => setControls(true)

    useEffect(() => {
        const video = videoRef.current
        const lessMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
        if (lessMotion || !('IntersectionObserver' in window)) {
            setControls(true)
            return undefined
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                // The browser may still refuse, for example in a battery saver mode
                video.play()?.catch((error) => {
                    if (error.name === 'NotAllowedError') setControls(true)
                })
            } else {
                video.pause()
            }
        }, { threshold: 0.4 })
        observer.observe(video)
        return () => observer.disconnect()
    }, [])

    return (
        <video
            ref={videoRef}
            src={src}
            poster={poster}
            aria-label={alt}
            width={width}
            height={height}
            style={{ aspectRatio: `${width} / ${height}` }}
            className={className}
            controls={controls}
            tabIndex={0}
            onMouseEnter={showControls}
            onMouseLeave={(event) => setControls(event.currentTarget.paused)}
            onTouchStart={showControls}
            onFocus={showControls}
            muted
            loop
            playsInline
            preload="none"
        />
    )
}

export default AutoVideo
