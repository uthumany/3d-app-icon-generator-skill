import { useAppState } from '../state/appStateContext.js'

export default function DayCard({ day, isCurrent, onOpen }) {
  const { getLog } = useAppState()
  const log = getLog(day.day)
  const classes = ['day-card']
  if (log.complete) classes.push('done')
  if (isCurrent) classes.push('current')

  return (
    <button type="button" className={classes.join(' ')} onClick={() => onOpen(day.day)}>
      <div className="day-card-head">
        <span className="day-num">Day {day.day}</span>
        {log.complete ? <span className="pill done">Done</span> : null}
        {isCurrent && !log.complete ? <span className="pill today">Today</span> : null}
      </div>
      <h3>{day.title}</h3>
      <p>{day.task}</p>
      <span className="metric">Metric: {day.metric}</span>
    </button>
  )
}
