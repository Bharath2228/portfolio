import React from 'react'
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

    return (
        <article className="section detail">
            <div className="container">
                <BackLink />

                {/* Title block beside the rig photo: the photo is square, so at
                    full width it would fill the whole screen on its own. */}
                <div className={entry.image ? "detail__intro" : undefined}>
                    <header className="detail__head">
                        <p className="detail__meta">{entry.period} · {entry.place}</p>
                        <h1 className="detail__title">{entry.org}</h1>
                        <p className="detail__role">{entry.role}</p>
                        <p className="detail__lead">{entry.summary}</p>
                        <p className="detail__lead">{entry.description}</p>
                    </header>

                    {entry.image && (
                        <a
                            href={entry.image}
                            target="_blank"
                            rel="noreferrer"
                            className="detail__media detail__media--side"
                            aria-label="Open the annotated photo at full size"
                        >
                            <img src={entry.image} alt={entry.imageAlt} />
                            <span className="detail__zoom" aria-hidden="true">
                                <i className="bx bx-expand-alt"></i> View full size
                            </span>
                        </a>
                    )}
                </div>

                {entry.deepDive &&
                    entry.deepDive.map((section) => (
                        <section className="detail__row" key={section.heading}>
                            <h2 className="detail__label">{section.heading}</h2>
                            {section.layout === "steps" ? (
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
                            ) : (
                                <ul className="points">
                                    {section.bullets.map((bullet, index) => (
                                        <li key={index}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                {entry.annotations && (
                    <section className="detail__row">
                        <h2 className="detail__label">What's labelled on the rig</h2>
                        <dl className="spec spec--notes">
                            {entry.annotations.map((item) => (
                                <div className="spec__row" key={item.label}>
                                    <dt className="spec__label">{item.label}</dt>
                                    <dd className="spec__value">{item.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}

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
