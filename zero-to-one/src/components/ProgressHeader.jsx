import { useAppState } from '../state/appStateContext.js'
import { scoreBreakdown, scoreLabel } from '../lib/score.js'

const TABS = [
  { id: 'playbook', label: 'Playbook' },
  { id: 'unstick', label: 'Unstick me' },
  { id: 'postmortem', label: 'Post-mortem' },
  { id: 'settings', label: 'Settings' },
]

export default function ProgressHeader({ view, onNavigate }) {
  const { score, stats, currentDay, completedDays, profile } = useAppState()
  const breakdown = scoreBreakdown(stats)

  return (
    <header className="header">
      <div className="header-top">
        <button type="button" className="brand" onClick={() => onNavigate('playbook')}>
          <span className="brand-mark">0→1</span>
          <span className="brand-text">
            Zero to One
            <small>{profile ? profile.customer : '14 days to your first paying customer'}</small>
          </span>
        </button>

        <div className="score-block">
          <div className="score-ring" style={{ '--pct': score }}>
            <div className="score-ring-inner">
              <strong>{score}</strong>
              <span>/100</span>
            </div>
          </div>
          <div className="score-meta">
            <span className="score-label">{scoreLabel(score)}</span>
            <span className="score-sub">Launch readiness</span>
          </div>
        </div>
      </div>

      <div className="day-strip">
        <div className="day-badge">
          Day <strong>{currentDay}</strong> of 14
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={completedDays} aria-valuemax={14}>
          <div className="progress-fill" style={{ width: `${(completedDays / 14) * 100}%` }} />
        </div>
        <div className="progress-caption">{completedDays}/14 days done</div>
      </div>

      <div className="breakdown">
        {breakdown.map((item) => (
          <div key={item.label} className="breakdown-item">
            <span className="breakdown-label">{item.label}</span>
            <span className="breakdown-value">{item.value}</span>
            <span className="breakdown-points">
              +{item.points}
              <small>/{item.max}</small>
            </span>
          </div>
        ))}
      </div>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={view === tab.id ? 'tab active' : 'tab'}
            onClick={() => onNavigate(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
