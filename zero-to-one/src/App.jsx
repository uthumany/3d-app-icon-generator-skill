import { useState } from 'react'
import { AppStateProvider } from './state/AppState.jsx'
import { useAppState } from './state/appStateContext.js'
import ProgressHeader from './components/ProgressHeader.jsx'
import IdeaIntake from './components/IdeaIntake.jsx'
import Playbook from './components/Playbook.jsx'
import DecisionTree from './components/DecisionTree.jsx'
import PostMortem from './components/PostMortem.jsx'
import Settings from './components/Settings.jsx'

const VIEWS = {
  playbook: Playbook,
  unstick: DecisionTree,
  postmortem: PostMortem,
  settings: Settings,
}

function Shell() {
  const { profile } = useAppState()
  const [view, setView] = useState('playbook')

  if (!profile) {
    return (
      <main className="app onboarding">
        <IdeaIntake />
      </main>
    )
  }

  const View = VIEWS[view] || Playbook

  return (
    <div className="app">
      <ProgressHeader view={view} onNavigate={setView} />
      <main className="content">
        <View />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <Shell />
    </AppStateProvider>
  )
}
