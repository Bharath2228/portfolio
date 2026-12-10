import React from 'react'
import { Link } from 'react-router-dom'
import { allProjects } from '../work/Data'
import { experienceDetails } from '../qualification/experienceData'

// Every detail page, in reading order: the robot cell first, then the
// projects as they appear on the home page. The last one loops to the first.
const pages = [
    ...Object.values(experienceDetails).map((entry) => ({
        to: `/experience/${entry.id}`,
        kind: 'Experience',
        title: entry.org,
    })),
    ...allProjects.map((project) => ({
        to: `/projects/${project.id}`,
        kind: 'Project',
        title: project.title,
    })),
]

// Closes a detail page with a way forward instead of a dead end.
const DetailNext = ({ current }) => {
    const index = pages.findIndex((page) => page.to === current)
    if (index === -1 || pages.length < 2) return null
    const next = pages[(index + 1) % pages.length]

    return (
        <Link to={next.to} className="card card--link detail-next">
            <span className="detail-next__text">
                <span className="detail-next__label">Next {next.kind.toLowerCase()}</span>
                <span className="detail-next__title">{next.title}</span>
            </span>
            <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>
        </Link>
    )
}

export default DetailNext
