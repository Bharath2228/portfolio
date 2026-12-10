import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ShieldCheck } from '@phosphor-icons/react'
import './work.css'
import { featuredProjects, otherProjects } from './Data'
import SectionHead from '../shared/SectionHead'
import Reveal from '../shared/Reveal'

const projectImage = (project) => project.thumbnail || project.media?.image || project.image

// Bento: the lead project gets a wide tile, the rest fill a 3-column grid.
// Five projects, five tiles; a project with no screenshot gets a tinted
// tile with an icon instead of an empty image box.
const tileSizes = {
    arm: 'tile--wide',
}

const ProjectTile = ({ project, index }) => {
    const image = projectImage(project)

    return (
        <Reveal as="li" className={`tile ${tileSizes[project.id] || ''}`} delay={index * 60}>
            <Link className="tile__link" to={`/projects/${project.id}`}>
                <div className={`tile__media${image ? '' : ' tile__media--plain'}`}>
                    {image ? (
                        <img src={image} alt={`${project.title} preview`} loading="lazy" />
                    ) : (
                        <ShieldCheck size={56} weight="duotone" aria-hidden="true" />
                    )}
                </div>
                <div className="tile__body">
                    <div className="tile__head">
                        <h3 className="tile__title">{project.title}</h3>
                        <ArrowUpRight className="tile__arrow" size={20} weight="bold" aria-hidden="true" />
                    </div>
                    <p className="tile__summary">{project.summary || project.description}</p>
                    {project.techStack && (
                        <p className="tile__stack mono">{project.techStack.slice(0, 4).join(', ')}</p>
                    )}
                </div>
            </Link>
        </Reveal>
    )
}

const Work = () => {
    const projects = [...featuredProjects, ...otherProjects]

    return (
        <section className="section" id="projects">
            <div className="container">
                <SectionHead
                    title="Selected projects"
                    lead="Robotics, embedded security and tooling work, plus two earlier web apps."
                />

                <ul className="bento">
                    {projects.map((project, index) => (
                        <ProjectTile project={project} index={index} key={project.id} />
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Work
