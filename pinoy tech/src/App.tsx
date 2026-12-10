import { useMemo, useState } from 'react'
import { isSupabaseConfigured } from './lib/supabase'

type Device = {
  name: string
  room: string
  kind: string
  status: 'Online' | 'Standby'
  value: string
  color: string
  icon: string
}

const devices: Device[] = [
  { name: 'Living Room Lights', room: 'Living room', kind: 'Lighting', status: 'Online', value: '68%', color: 'amber', icon: '✦' },
  { name: 'Bedroom AC', room: 'Bedroom', kind: 'Climate', status: 'Online', value: '24°C', color: 'blue', icon: '◌' },
  { name: 'Front Door Lock', room: 'Entryway', kind: 'Security', status: 'Standby', value: 'Locked', color: 'green', icon: '◇' },
  { name: 'Kitchen Camera', room: 'Kitchen', kind: 'Security', status: 'Online', value: 'Active', color: 'violet', icon: '◉' },
]

const scenes = [
  { name: 'Good morning', detail: 'Open blinds · Start coffee', icon: '☼', color: 'sun' },
  { name: 'Movie night', detail: 'Dim lights · Set the mood', icon: '▰', color: 'pink' },
  { name: 'Away mode', detail: 'Secure your home', icon: '⌂', color: 'teal' },
]

function App() {
  const [activeScene, setActiveScene] = useState<string | null>(null)
  const [selectedRoom, setSelectedRoom] = useState('All rooms')
  const [notice, setNotice] = useState('')

  const visibleDevices = useMemo(
    () => selectedRoom === 'All rooms' ? devices : devices.filter((device) => device.room === selectedRoom),
    [selectedRoom],
  )

  const runScene = (scene: string) => {
    setActiveScene(scene)
    setNotice(`${scene} scene is ready to run.`)
    window.setTimeout(() => setNotice(''), 2800)
  }

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="PinoyTech home">
          <span className="brand-mark">P</span>
          <span>pinoy<span>tech</span></span>
        </a>
        <div className="nav-links" aria-label="Main navigation">
          <a className="active" href="#overview">Overview</a>
          <a href="#devices">Devices</a>
          <a href="#scenes">Scenes</a>
        </div>
        <button className="avatar" aria-label="Open profile menu">KA</button>
      </nav>

      <section className="hero" id="overview">
        <div>
          <p className="eyebrow">THURSDAY, DECEMBER 10, 2026</p>
          <h1>Good afternoon, Kyle.</h1>
          <p className="hero-copy">Your home is calm, connected, and ready for whatever today brings.</p>
        </div>
        <div className="weather-card">
          <span className="weather-icon">☀</span>
          <div><strong>28°</strong><span>Partly cloudy</span></div>
          <small>Manila, PH</small>
        </div>
      </section>

      {notice && <div className="toast" role="status">{notice}</div>}

      <section className="stats-grid" aria-label="Home summary">
        <article className="stat-card accent-yellow"><span className="stat-icon">◉</span><div><p>Devices online</p><strong>12 <small>/ 14</small></strong></div><span className="trend up">+2 today</span></article>
        <article className="stat-card accent-blue"><span className="stat-icon">⌁</span><div><p>Energy today</p><strong>8.4 <small>kWh</small></strong></div><span className="trend neutral">-12% vs avg</span></article>
        <article className="stat-card accent-green"><span className="stat-icon">◇</span><div><p>Home security</p><strong>Secure</strong></div><span className="trend secure">All clear</span></article>
      </section>

      <section className="content-grid">
        <div className="panel devices-panel" id="devices">
          <div className="panel-heading"><div><p className="eyebrow">YOUR HOME</p><h2>Devices</h2></div><select value={selectedRoom} onChange={(event) => setSelectedRoom(event.target.value)} aria-label="Filter devices by room"><option>All rooms</option><option>Living room</option><option>Bedroom</option><option>Entryway</option><option>Kitchen</option></select></div>
          <div className="device-list">
            {visibleDevices.map((device) => <article className="device-row" key={device.name}><span className={`device-icon ${device.color}`}>{device.icon}</span><div className="device-info"><strong>{device.name}</strong><span>{device.room} · {device.kind}</span></div><span className={`status ${device.status === 'Online' ? 'online' : 'standby'}`}><i />{device.status}</span><strong className="device-value">{device.value}</strong><button className="more-button" aria-label={`More options for ${device.name}`}>•••</button></article>)}
          </div>
          <button className="text-button" onClick={() => setNotice('Device management will be available once your device registry is connected.')}>View all devices <span>→</span></button>
        </div>

        <div className="panel scene-panel" id="scenes">
          <div className="panel-heading"><div><p className="eyebrow">ONE TAP</p><h2>Scenes</h2></div><button className="add-button" onClick={() => setNotice('Scene builder is ready for your next routine.')}>+ New scene</button></div>
          <div className="scene-list">{scenes.map((scene) => <button className={`scene-card ${activeScene === scene.name ? 'selected' : ''}`} key={scene.name} onClick={() => runScene(scene.name)}><span className={`scene-icon ${scene.color}`}>{scene.icon}</span><span><strong>{scene.name}</strong><small>{scene.detail}</small></span><span className="scene-arrow">→</span></button>)}</div>
          <p className="scene-tip"><span>✦</span> Scenes automate multiple devices at once.</p>
        </div>
      </section>

      <footer className="footer"><span>pinoytech <b>·</b> Smart living, made simple.</span><span className={`connection ${isSupabaseConfigured ? 'connected' : 'offline'}`}><i /> {isSupabaseConfigured ? 'Connected to Supabase' : 'Demo mode'}</span></footer>
    </main>
  )
}

export default App
