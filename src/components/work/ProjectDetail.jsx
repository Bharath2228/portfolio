import React from 'react'
import { Link, useParams } from 'react-router-dom'
import '../shared/detail.css'
import { allProjects } from './Data'
import ProjectStory, { StoryFigure } from './ProjectStory'
import Figure from '../shared/Figure'
import DetailNext from '../shared/DetailNext'

const BackLink = () => (
    <Link to="/#projects" className="detail__back">
        <i className="bx bx-left-arrow-alt" aria-hidden="true"></i>
        Back to projects
    </Link>
)

const ProjectDetail = () => {
    const { id } = useParams()
    const project = allProjects.find((p) => p.id === id)

    if (!project) {
        return (
            <section className="section detail">
                <div className="container">
                    <BackLink />
                    <header className="detail__head">
                        <h1 className="detail__title">Project not found</h1>
                        <p className="detail__lead">There is no project at this address. The full list is on the home page.</p>
                    </header>
                </div>
            </section>
        )
    }

    // A project with a full write-up gets its own page layout.
    if (project.story) {
        const { name, tagline, byline, why, skills, hero, sections } = project.story
        return (
            <article className="section detail">
                <div className="container">
                    <BackLink />
                    <header className="story-hero">
                        <div className="story-hero__halves">
                            <div className="story-hero__text">
                                <h1>{name}</h1>
                                <p className="story-hero__tagline">{tagline}</p>
                                <p className="story-hero__description">{project.description}</p>
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                                    <i className="bx bxl-github" aria-hidden="true"></i>
                                    Source on GitHub
                                </a>
                            </div>
                            <StoryFigure item={hero} number={1} />
                            <p className="story-hero__byline">{byline}</p>
                        </div>
                        <p className="story-hero__why">{why}</p>
                        <ul className="chips story-hero__skills" aria-label="Skills used">
                            {skills.map((skill) => <li className="chip" key={skill}>{skill}</li>)}
                        </ul>
                    </header>
                    <ProjectStory sections={sections} />
                    <DetailNext current={`/projects/${project.id}`} />
                </div>
            </article>
        )
    }

    const media = project.media?.gif || project.media?.image || project.image
    const meta = project.organisation || project.category
    const wide = project.mediaLayout === 'wide'

    return (
        <article className="section detail">
            <div className="container">
                <BackLink />

                {/* Title block beside the media, so a screenshot or demo never
                    fills the whole screen. The looping demo wins over the still. */}
                <div className={media ? `detail__intro${wide ? " detail__intro--stacked" : ""}` : undefined}>
                    <header className="detail__head">
                        <p className="detail__meta">{meta}</p>
                        <h1 className="detail__title">{project.title}</h1>
                        {(project.description || project.summary).split('\n\n').map((paragraph) => (
                            <p className="detail__lead" key={paragraph}>{paragraph}</p>
                        ))}

                        {(project.demo || project.github) && (
                            <div className="detail__links">
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">
                                        Live demo
                                        <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>
                                    </a>
                                )}
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                                        <i className="bx bxl-github" aria-hidden="true"></i>
                                        Source on GitHub
                                    </a>
                                )}
                            </div>
                        )}
                    </header>

                    {media && (
                        <Figure number={1} caption={project.mediaCaption}>
                            <a
                                href={media}
                                target="_blank"
                                rel="noreferrer"
                                className="detail__media detail__media--side"
                                aria-label={`Open the ${project.title} ${project.media?.gif ? "demo" : "screenshot"} at full size`}
                            >
                                <img
                                    src={media}
                                    alt={project.media?.gif ? `Looping demo of ${project.title}` : `${project.title} preview`}
                                />
                                <span className="detail__zoom" aria-hidden="true">
                                    <i className="bx bx-expand-alt"></i> View full size
                                </span>
                            </a>
                        </Figure>
                    )}
                </div>

                {project.specs && (
                    <section className="detail__row">
                        <h2 className="detail__label">Specs</h2>
                        <dl className="spec">
                            {project.specs.map((spec) => (
                                <div className="spec__row" key={spec.label}>
                                    <dt className="spec__label">{spec.label}</dt>
                                    <dd className="spec__value">{spec.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}

                {project.features && (
                    <section className="detail__row">
                        <h2 className="detail__label">Features</h2>
                        <ul className="points">
                            {project.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {project.gallery && (
                    <section className="detail__row">
                        <h2 className="detail__label">Inside the app</h2>
                        <div className="screens">
                            {project.gallery.map((item, index) => (
                                <div className="screens__row" key={item.image}>
                                    <Figure number={index + 2} caption={item.figure}>
                                        <div className="screens__media">
                                            <img src={item.image} alt={item.label || project.title} className="screens__img" loading="lazy" />
                                        </div>
                                    </Figure>
                                    <div className="screens__copy">
                                        <span className="screens__index" aria-hidden="true">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {item.label && <h3 className="screens__label">{item.label}</h3>}
                                        {item.caption && <p className="screens__text">{item.caption}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {project.techStack && (
                    <section className="detail__row">
                        <h2 className="detail__label">Tech stack</h2>
                        <ul className="chips">
                            {project.techStack.map((tech) => (
                                <li className="chip" key={tech}>{tech}</li>
                            ))}
                        </ul>
                    </section>
                )}

                <DetailNext current={`/projects/${project.id}`} />
            </div>
        </article>
    )
}

export default ProjectDetail
