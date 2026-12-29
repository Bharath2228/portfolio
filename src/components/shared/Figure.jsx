import React from 'react'

// A picture or video with a numbered description under it.
const Figure = ({ number, caption, children }) => (
    <figure className="figure">
        {children}
        <figcaption className="figure__caption">
            <span className="figure__number">Figure {number}.</span> {caption}
        </figcaption>
    </figure>
)

export default Figure
