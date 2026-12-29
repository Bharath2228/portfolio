import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ShieldCheck } from '@phosphor-icons/react'
import './work.css'
import { featuredProjects, otherProjects } from './Data'
import SectionHead from '../shared/SectionHead'
import Reveal from '../shared/Reveal'

const projectImage = (project) => project.thumbnail || project.media?.image || project.image

// A project with no screenshot gets a tinted field with an icon instead of an
// empty image box.
const ProjectTile = ({ project, index }) => {
    const image = projectImage(project)

    return (
        <Reveal as="li" className="tile" delay={index * 60}>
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

const Work = () => (
    <section className="section" id="projects">
        <div className="container">
            <SectionHead
                title="Featured projects"
                lead="A robot arm that packs spoken orders, and an encrypted control link for drones."
            />
            <ul className="tiles tiles--featured">
                {featuredProjects.map((project, index) => (
                    <ProjectTile project={project} index={index} key={project.id} />
                ))}
            </ul>

            <div className="projects__other">
                <SectionHead
                    title="Other projects"
                    lead="A desktop tool for research data, and two earlier web apps."
                />
                <ul className="tiles">
                    {otherProjects.map((project, index) => (
                        <ProjectTile project={project} index={index} key={project.id} />
                    ))}
                </ul>
            </div>
        </div>
    </section>
)

export default Work
