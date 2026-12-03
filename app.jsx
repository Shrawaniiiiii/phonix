import { useState } from 'react'
import CameraView from './components/CameraView.jsx'
import ControlPanel from './components/ControlPanel.jsx'
import StatusBar from './components/StatusBar.jsx'
import GestureGuide from './components/GestureGuide.jsx'

const DEFAULT_SETTINGS = {
  fireOn: true,
  iceOn: true,
  intensity: 1,
  size: 1,
  speed: 1,
}

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  // Placeholders: later phases will update these from real tracking.
  const [status] = useState({
    camera: 'Not started',
    hands: 0,
    gesture: 'None',
    fps: 0,
  })

  const updateSetting = (key, value) =>
    setSettings((prev) => ({ ...prev, [key]: value }))

  const reset = () => setSettings(DEFAULT_SETTINGS)

  return (
    <div className="app">
      <CameraView />
      <StatusBar status={status} />
      <ControlPanel
        settings={settings}
        onChange={updateSetting}
        onReset={reset}
      />
      <GestureGuide />
    </div>
  )
}
