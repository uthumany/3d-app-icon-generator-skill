import { useState } from 'react'
import { DAYS } from '../lib/playbook.js'
import { useAppState } from '../state/appStateContext.js'
import DayCard from './DayCard.jsx'
import DayDetail from './DayDetail.jsx'
import Counters from './Counters.jsx'

export default function Playbook() {
  const { currentDay, profile } = useAppState()
  const [openDay, setOpenDay] = useState(null)
  const day = DAYS.find((d) => d.day === openDay)

  return (
    <div className="playbook">
      <section className="today-banner">
        <div>
          <span className="kicker">Today&apos;s move</span>
          <h2>{DAYS[currentDay - 1].task}</h2>
          <p className="metric big">Metric: {DAYS[currentDay - 1].metric}</p>
        </div>
        <button type="button" className="btn primary big" onClick={() => setOpenDay(currentDay)}>
          Open day {currentDay}
        </button>
      </section>

      <Counters />

      <h2 className="section-title">Your 14 days</h2>
      <p className="muted">
        Every template is written for <strong>{profile.customer}</strong> at <strong>{profile.price}</strong>.
      </p>

      <div className="day-grid">
        {DAYS.map((d) => (
          <DayCard key={d.day} day={d} isCurrent={d.day === currentDay} onOpen={setOpenDay} />
        ))}
      </div>

      {day && <DayDetail day={day} onClose={() => setOpenDay(null)} />}
    </div>
  )
}
