import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Megaphone, Clock, CheckCircle2, AlertTriangle, ArrowUpRight, BadgeCheck, Brain, Ticket } from 'lucide-react'
import { streets, reflect, fmt } from '../lib/memory'
import { getStreets, getHistory } from '../lib/api'

const TYPES = {
  complaint: { label: 'Complaint', Icon: Megaphone, cls: 'border-amber-400/40 bg-amber-400/10 text-amber-200' },
  promise: { label: 'Promise', Icon: Clock, cls: 'border-sky-400/40 bg-sky-400/10 text-sky-200' },
  closed: { label: 'Marked resolved', Icon: CheckCircle2, cls: 'border-slate-400/40 bg-slate-400/10 text-slate-200' },
  dispute: { label: 'False closure', Icon: AlertTriangle, cls: 'border-red-400/50 bg-red-500/10 text-red-200' },
  verified: { label: 'Verified by residents', Icon: BadgeCheck, cls: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' },
  escalation: { label: 'Escalated', Icon: ArrowUpRight, cls: 'border-violet-400/40 bg-violet-400/10 text-violet-200' },
}
const levelCls = { high: 'bg-red-500/20 text-red-200', mid: 'bg-amber-400/20 text-amber-200', low: 'bg-emerald-400/20 text-emerald-200' }
const card = 'rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5 shadow-lg shadow-black/20'

export default function Timeline({ role }) {
  const [params, setParams] = useSearchParams()
  const [names, setNames] = useState(streets.map(s => s.name))
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const street = params.get('street') || names[0]

  useEffect(() => {
    let active = true
    getStreets().then(list => { if (active) setNames(list) })
      .catch(() => { if (active) setError('Cannot reach the backend. Start it and refresh this page.') })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setEvents([])
    getHistory(street).then(list => {
      if (active) setEvents([...list].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id))
    }).catch(() => {
      if (active) setError('Cannot load history. Make sure the backend is running.')
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [street])

  const r = useMemo(() => reflect(events), [events])
  const latest = [...events].reverse().find(e => e.type === 'complaint')

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Memory timeline</h1>
      <p className="mt-2 text-slate-300">Viewing as {role}. Pick a street to see what the agent recalls.</p>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist">
        {names.map(name => (
          <button key={name} role="tab" aria-selected={name === street} onClick={() => setParams({ street: name })}
            className={'rounded-full border px-4 py-2 text-sm font-medium transition ' + (name === street ? 'border-teal-300 bg-teal-300 text-slate-900' : 'border-white/15 hover:bg-white/10')}>
            {name}
          </button>))}
      </div>

      {error && <p role="alert" className="mt-4 text-red-300">{error}</p>}
      {loading && <p className="mt-4 text-slate-300">Loading history…</p>}
      {!loading && !error && !events.length && <p className="mt-4 text-slate-300">No reports found for this location.</p>}
      {!loading && !error && events.length > 0 && (
      <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className={card + ' opacity-80'}>
            <p className="text-sm font-semibold text-slate-400">Without memory</p>
            <div className="mt-3 flex items-center gap-2 font-bold"><Ticket className="h-5 w-5" />New ticket</div>
            <p className="mt-2 text-sm text-slate-300">{latest?.text}</p>
            <span className="mt-3 inline-block rounded-full bg-slate-500/30 px-3 py-1 text-sm">Open. No history.</span>
          </div>
          <div className={card + ' border-teal-400/40 bg-teal-400/10'}>
            <p className="flex items-center gap-2 text-sm font-semibold text-teal-300"><Brain className="h-4 w-4" />With memory</p>
            <p className="mt-3 font-bold">Memory used for this decision</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-200">{r.reasons.map(x => <li key={x}>{x}</li>)}</ul>
            <span className={'mt-4 inline-block rounded-full px-3 py-1 text-sm font-semibold ' + levelCls[r.level]}>{r.decision}</span>
          </div>
        </aside>

        <ol className="relative space-y-4 border-l border-white/15 pl-6" key={street}>
          {events.map((e, k) => {
            const T = TYPES[e.type]
            return (
              <motion.li key={e.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.07 }} className="relative">
                <span className={'absolute -left-[38px] top-3 flex h-6 w-6 items-center justify-center rounded-full border ' + T.cls}><T.Icon className="h-3.5 w-3.5" /></span>
                <div className={'rounded-xl border p-4 ' + T.cls}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold">{T.label}</span><span className="text-sm opacity-80">{fmt(e.date)}</span>
                  </div>
                  <p className="mt-1 text-slate-100">{e.text}</p>
                  <p className="mt-1 text-sm opacity-70">{e.actor}</p>
                </div>
              </motion.li>)
          })}
        </ol>
      </div>
      )}
    </div>
  )
}
