import React from 'react'

const WIDTH = 720
const HEIGHT = 400
const PLOT = { left: 62, right: 690, top: 24, bottom: 330 }

// One line on one axis, drawn in the page's own colors so it works in both themes.
const LineChart = ({ data, alt, xTicks, yTicks, xLabel, unit = '', marks = [], notes = [] }) => {
    const [xMin, xMax] = [xTicks[0], xTicks[xTicks.length - 1]]
    const [yMin, yMax] = [yTicks[0], yTicks[yTicks.length - 1]]
    const x = (value) => PLOT.left + ((value - xMin) / (xMax - xMin)) * (PLOT.right - PLOT.left)
    const y = (value) => PLOT.bottom - ((value - yMin) / (yMax - yMin)) * (PLOT.bottom - PLOT.top)

    return (
        <svg className="chart" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={alt}>
            {yTicks.map((tick) => (
                <g key={tick}>
                    <line className="chart__grid" x1={PLOT.left} x2={PLOT.right} y1={y(tick)} y2={y(tick)} />
                    <text x={PLOT.left - 10} y={y(tick) + 5} textAnchor="end">{tick}{unit}</text>
                </g>
            ))}
            {xTicks.map((tick) => (
                <text key={tick} x={x(tick)} y={PLOT.bottom + 26} textAnchor="middle">{tick}</text>
            ))}
            <text x={(PLOT.left + PLOT.right) / 2} y={HEIGHT - 12} textAnchor="middle">{xLabel}</text>
            <polyline className="chart__line" points={data.map(([a, b]) => `${x(a).toFixed(1)},${y(b).toFixed(1)}`).join(' ')} />
            {marks.map((mark) => (
                <circle
                    key={mark.x}
                    className={mark.open ? 'chart__mark chart__mark--open' : 'chart__mark'}
                    cx={x(mark.x)}
                    cy={y(mark.y)}
                    r="6"
                />
            ))}
            {notes.map((note) => (
                <text key={note.text} className="chart__note" x={x(note.x)} y={y(note.y)} textAnchor={note.anchor || 'middle'}>
                    {note.text}
                </text>
            ))}
        </svg>
    )
}

export default LineChart
