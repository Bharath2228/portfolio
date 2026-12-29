import React from 'react'
import './story.css'
import AutoVideo from '../shared/AutoVideo'
import Figure from '../shared/Figure'
import LineChart from './LineChart'

// One picture, video or chart. The size sets the shape on the page: it reserves the space
// while loading, and trims the edges when the file has another shape.
export const StoryFigure = ({ item, number }) => {
    let content
    if (item.chart) {
        content = <div className="story-frame story-frame--chart"><LineChart {...item.chart} /></div>
    } else if (item.video) {
        content = (
            <div className="story-frame">
                <AutoVideo src={item.video} poster={item.poster} alt={item.alt} size={item.size} />
            </div>
        )
    } else {
        content = (
            <a href={item.image} target="_blank" rel="noreferrer" className="story-frame story-frame--zoom">
                <img src={item.image} alt={item.alt} width={item.size[0]} height={item.size[1]} style={{ aspectRatio: `${item.size[0]} / ${item.size[1]}` }} loading="lazy" />
            </a>
        )
    }
    return <Figure number={number} caption={item.caption}>{content}</Figure>
}

const Results = ({ items }) => (
    <dl className="story-results">
        {items.map((item) => (
            <div key={item.value}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
            </div>
        ))}
    </dl>
)

const Growth = ({ columns, rows }) => (
    <table className="story-growth">
        <thead>
            <tr>
                <td></td>
                {columns.map((column) => <th scope="col" key={column}>{column}</th>)}
            </tr>
        </thead>
        <tbody>
            {rows.map((row) => (
                <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td data-label={columns[0]}>{row.before}</td>
                    <td data-label={columns[1]}>{row.after}</td>
                </tr>
            ))}
        </tbody>
    </table>
)

const Trace = ({ quote, items }) => (
    <>
        <p className="story-trace__quote">&ldquo;{quote}&rdquo;</p>
        <ol className="story-trace">
            {items.map((item) => (
                <li key={item.label}>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                    <p className="story-trace__tools">{item.tools}</p>
                </li>
            ))}
        </ol>
    </>
)

const Chapters = ({ items, firstFigure }) => {
    let figure = firstFigure
    return (
        <ol className="story-chapters">
            {items.map((item, index) => (
                <li className="story-chapter" key={item.title}>
                    <div className="story-chapter__text">
                        <h3><span className="story-chapter__number">{index + 1}.</span> {item.title}</h3>
                        <h4>The problem</h4>
                        <p>{item.problem}</p>
                        <h4>What I built</h4>
                        <p>{item.built}</p>
                        <h4>The result</h4>
                        <p className="story-chapter__result">{item.result}</p>
                        <p className="story-chapter__tools">{item.tools}</p>
                    </div>
                    <div className="story-chapter__media">
                        {item.media.map((entry) => (
                            <div className={entry.half ? 'story-chapter__half' : undefined} key={entry.caption}>
                                <StoryFigure item={entry} number={figure++} />
                            </div>
                        ))}
                    </div>
                </li>
            ))}
        </ol>
    )
}

const Table = ({ columns, rows, strong }) => (
    <table className={strong ? 'story-table story-table--strong' : 'story-table'}>
        <thead>
            <tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
            {rows.map(([first, second]) => (
                <tr key={first}>
                    <th scope="row">{first}</th>
                    <td>{second}</td>
                </tr>
            ))}
        </tbody>
    </table>
)

const Skills = ({ items }) => (
    <dl className="spec">
        {items.map((item) => (
            <div className="spec__row" key={item.label}>
                <dt className="spec__label">{item.label}</dt>
                <dd className="spec__value">{item.value}</dd>
            </div>
        ))}
    </dl>
)

const List = ({ items }) => (
    <ul className="points">
        {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
)

const blocks = { results: Results, growth: Growth, trace: Trace, chapters: Chapters, table: Table, skills: Skills, list: List }

// These read better with the heading beside them than above them.
const beside = ['table', 'skills', 'list']

// Figure 1 is the video at the top of the page, so the chapters count from 2.
const ProjectStory = ({ sections }) => (
    <div className="story">
        {sections.map((section) => {
            const Block = blocks[section.type]
            return (
                <section
                    className={beside.includes(section.type) ? 'story-section story-section--beside' : 'story-section'}
                    key={section.heading}
                >
                    <div className="story-section__head">
                        <h2>{section.heading}</h2>
                        {section.intro && <p>{section.intro}</p>}
                    </div>
                    <div><Block {...section} firstFigure={2} /></div>
                </section>
            )
        })}
    </div>
)

export default ProjectStory
