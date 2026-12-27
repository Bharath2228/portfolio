import React, { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../shared/detail.css'
import { experienceDetails } from './experienceData'
import DetailNext from '../shared/DetailNext'

const BackLink = () => (
    <Link to="/#experience" className="detail__back">
        <i className="bx bx-left-arrow-alt" aria-hidden="true"></i>
        Back to experience
    </Link>
)

const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' &&
    Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches)

const SectionVideo = ({ media }) => (
    <figure className="detail__figure">
        <video
            src={media.src}
            poster={media.poster}
            aria-label={media.alt}
            autoPlay={!prefersReducedMotion()}
            muted
            loop
            playsInline
            controls
            preload="metadata"
        />
        <figcaption>{media.caption}</figcaption>
    </figure>
)

const LENS_SIZE = 210
const LENS_ZOOM = 2.4

// Photo with a magnifier that follows the mouse. The lens stops at the photo's
// edges, where most of the handwritten labels are, so it is never cut off.
// Touch has no hover: a tap opens the full-size photo, as a click does.
const CellPhoto = ({ src, alt }) => {
    const imageRef = useRef(null)
    const [lens, setLens] = useState(null)

    const moveLens = (event) => {
        if (event.pointerType !== 'mouse') return
        const image = imageRef.current
        const box = image.getBoundingClientRect()
        const width = image.offsetWidth
        const height = image.offsetHeight
        const x = ((event.clientX - box.left) / box.width) * width
        const y = ((event.clientY - box.top) / box.height) * height
        const half = LENS_SIZE / 2
        const clamp = (value, max) => Math.min(Math.max(value, 0), max)

        setLens({
            left: clamp(x - half, width - LENS_SIZE),
            top: clamp(y - half, height - LENS_SIZE),
            backgroundSize: `${width * LENS_ZOOM}px ${height * LENS_ZOOM}px`,
            backgroundPosition: `${half - x * LENS_ZOOM}px ${half - y * LENS_ZOOM}px`,
        })
    }

    return (
        <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="detail__media detail__media--side"
            aria-label="Open the annotated photo at full size"
            onPointerMove={moveLens}
            onPointerLeave={() => setLens(null)}
        >
            <img ref={imageRef} src={src} alt={alt} />
            {lens ? (
                <span
                    className="detail__lens"
                    aria-hidden="true"
                    style={{ ...lens, width: LENS_SIZE, height: LENS_SIZE, backgroundImage: `url(${src})` }}
                />
            ) : (
                <span className="detail__zoom" aria-hidden="true">
                    <i className="bx bx-expand-alt"></i> View full size
                </span>
            )}
        </a>
    )
}

const ExperienceDetail = () => {
    const { id } = useParams()
    const entry = experienceDetails[id]

    if (!entry) {
        return (
            <section className="section detail">
                <div className="container">
                    <BackLink />
                    <header className="detail__head">
                        <h1 className="detail__title">Not found</h1>
                        <p className="detail__lead">There is no write-up at this address. The full timeline is on the home page.</p>
                    </header>
                </div>
            </section>
        )
    }

    // Numbered walkthroughs sit side by side; every other topic gets its own row.
    const sections = entry.deepDive || []
    const stepSections = sections.filter((section) => section.layout === "steps")
    const topicSections = sections.filter((section) => section.layout !== "steps")

    return (
        <article className="section detail">
            <div className="container">
                <BackLink />

                <header className="detail__head">
                    <p className="detail__meta">{entry.period} · {entry.place}</p>
                    <h1 className="detail__title">{entry.org}</h1>
                    <p className="detail__role">{entry.role}</p>
                    <p className="detail__lead">{entry.summary}</p>
                    <p className="detail__lead">{entry.description}</p>
                </header>

                {/* The labelled photo and what each label means come first: the
                    walkthroughs below use these names. */}
                {entry.annotations && (
                    <section className="detail__row">
                        <h2 className="detail__label">What's in the robot cell</h2>
                        <div className="detail__cell">
                            <CellPhoto src={entry.image} alt={entry.imageAlt} />
                            <dl className="detail__parts">
                                {entry.annotations.map((item) => (
                                    <div key={item.label}>
                                        <dt className="spec__label">{item.label}</dt>
                                        <dd className="spec__value">{item.detail}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>
                )}

                {stepSections.length > 0 && (
                    <div className="detail__row detail__columns">
                        {stepSections.map((section) => (
                            <section key={section.heading}>
                                <h2 className="detail__label">{section.heading}</h2>
                                {section.media && <SectionVideo media={section.media} />}
                                <ol className="detail__steps">
                                    {section.bullets.map((bullet, index) => (
                                        <li key={index}>
                                            <span className="detail__step-index" aria-hidden="true">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <p>{bullet}</p>
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        ))}
                    </div>
                )}

                {topicSections.map((section) => (
                    <section className="detail__row" key={section.heading}>
                        <h2 className="detail__label">{section.heading}</h2>
                        <ul className="points">
                            {section.bullets.map((bullet, index) => (
                                <li key={index}>{bullet}</li>
                            ))}
                        </ul>
                    </section>
                ))}

                {entry.tags && entry.tags.length > 0 && (
                    <section className="detail__row">
                        <h2 className="detail__label">Tech stack</h2>
                        <ul className="chips">
                            {entry.tags.map((tag) => (
                                <li className="chip" key={tag}>{tag}</li>
                            ))}
                        </ul>
                    </section>
                )}

                <DetailNext current={`/experience/${entry.id}`} />
            </div>
        </article>
    )
}

export default ExperienceDetail
