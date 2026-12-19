import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Megaphone, Clock, CheckCircle2, AlertTriangle, ArrowUpRight, BadgeCheck, Brain, Ticket } from 'lucide-react'
import { streets, recall, reflect, fmt } from '../lib/memory'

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
  const [i, setI] = useState(0)
  const street = streets[i]
  const events = useMemo(() => recall(street.name), [street])
  const r = useMemo(() => reflect(events), [events])
  const latest = [...events].reverse().find(e => e.type === 'complaint')

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Memory timeline</h1>
      <p className="mt-2 text-slate-300">Viewing as {role}. Pick a street to see what the agent recalls.</p>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist">
        {streets.map((s, k) => (
          <button key={s.name} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={'rounded-full border px-4 py-2 text-sm font-medium transition ' + (k === i ? 'border-teal-300 bg-teal-300 text-slate-900' : 'border-white/15 hover:bg-white/10')}>
            {s.name}
          </button>))}
      </div>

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
            <p className="mt-3 text-xs text-slate-400">Stub reasoning. TODO: replace with Hindsight reflect.</p>
          </div>
        </aside>

        <ol className="relative space-y-4 border-l border-white/15 pl-6" key={street.name}>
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
    </div>
  )
}
