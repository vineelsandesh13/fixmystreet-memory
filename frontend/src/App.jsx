import { useState } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import { Brain } from 'lucide-react'
import Landing from './pages/Landing'
import Timeline from './pages/Timeline'
import Report from './pages/Report'

export default function App() {
  const [role, setRole] = useState('Citizen')
  const link = ({ isActive }) => 'px-3 py-2 rounded-lg text-sm font-medium transition ' + (isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white')
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a1224]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2 font-bold"><Brain className="h-5 w-5 text-teal-300" />FixMyStreet Memory</NavLink>
          <div className="flex items-center gap-1">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/report" className={link}>Report issue</NavLink>
            <NavLink to="/timeline" className={link}>Memory timeline</NavLink>
            <select aria-label="Switch role" value={role} onChange={e => setRole(e.target.value)}
              className="ml-2 rounded-lg border border-white/15 bg-[#12203a] px-2 py-1.5 text-sm">
              <option>Citizen</option><option>Officer</option><option>Admin</option>
            </select>
          </div>
        </nav>
      </header>
      <main><Routes><Route path="/" element={<Landing />} /><Route path="/report" element={<Report />} /><Route path="/timeline" element={<Timeline role={role} />} /></Routes></main>
      <footer className="mt-24 border-t border-white/10 py-8 text-center text-sm text-slate-400">FixMyStreet Memory. Built on Hindsight memory for Hyderabad.</footer>
    </>
  )
}
