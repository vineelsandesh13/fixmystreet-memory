import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Brain, MapPin, Clock, ShieldAlert, FileText, Languages, Ticket, ArrowRight } from 'lucide-react'

const card = 'rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 shadow-lg shadow-black/20'
const reveal = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.45 } }

const features = [
  [MapPin, 'Report with a photo and a pin', 'Drop a pin, attach a photo and describe the problem in Telugu, Hindi or English.'],
  [Languages, 'Duplicates found by meaning', '"Water logging" and "drain overflow" on the same street are treated as one problem.'],
  [Brain, 'Hindsight remembers everything', 'Complaints, promises, closures and disputes are retained and recalled per location.'],
  [Clock, 'Promises become deadlines', '"Fixed in 7 days" is tracked, and a missed date is recorded.'],
  [ShieldAlert, 'Closures are verified', 'Residents confirm or dispute a fix, and every false closure is counted.'],
  [FileText, 'Escalation with proof', 'Letters and a Proof Pack cite the full history, ready for the commissioner or an RTI.'],
]
const steps = ['Report the problem', 'The agent recalls the location history', 'Promises and closures are checked', 'Repeat failures escalate with evidence']
const customers = [
  ['Municipal contractors', 'Fix repeat spots before an audit and defend against false blame.'],
  ['Resident associations', 'Turn scattered complaints into a Proof Pack for escalation and RTI.'],
  ['NGOs and watchdogs', 'Track department reliability and publish neglect reports.'],
]

export default function Landing() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Same pothole.<br /><span className="text-teal-300">Fifth complaint.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-300">Civic tickets close without being fixed because nothing remembers the last one. FixMyStreet Memory keeps every complaint, promise and dispute, and escalates when the record says it should.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/report" className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-teal-300">Report an issue <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/timeline" className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-teal-300">See the memory timeline <ArrowRight className="h-4 w-4" /></Link>
            <a href="#how" className="rounded-xl border border-white/20 px-5 py-3 font-semibold transition hover:bg-white/10">How it works</a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="grid gap-4 sm:grid-cols-2">
          <div className={card + ' opacity-80'}>
            <p className="text-sm font-semibold text-slate-400">Without memory</p>
            <div className="mt-4 flex items-center gap-2 text-xl font-bold"><Ticket className="h-5 w-5" />Ticket #204</div>
            <p className="mt-2 text-slate-300">Pothole, Ayyappa Society Road</p>
            <span className="mt-4 inline-block rounded-full bg-slate-500/30 px-3 py-1 text-sm">Open</span>
            <p className="mt-4 text-sm text-slate-400">No history. No context. Treated as new.</p>
          </div>
          <div className={card + ' border-teal-400/40 bg-teal-400/10'}>
            <p className="text-sm font-semibold text-teal-300">With memory</p>
            <div className="mt-4 flex items-center gap-2 text-xl font-bold"><Brain className="h-5 w-5 text-teal-300" />Ticket #204</div>
            <p className="mt-2 text-slate-200">5th complaint at this location</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-300"><li>2 closures disputed by residents</li><li>Fix promised twice, never kept</li></ul>
            <span className="mt-4 inline-block rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-200">Escalating to Ward Engineer</span>
          </div>
        </motion.div>
      </section>

      <motion.section {...reveal} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([Icon, t, d]) => (
          <div key={t} className={card + ' transition hover:-translate-y-1'}>
            <Icon className="h-6 w-6 text-teal-300" /><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p>
          </div>))}
      </motion.section>

      <section id="how" className="py-20">
        <h2 className="text-3xl font-bold">How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (<li key={s} className={card}><span className="text-2xl font-extrabold text-teal-300">{i + 1}</span><p className="mt-3 font-semibold">{s}</p></li>))}
        </ol>
      </section>

      <section className={card + ' grid gap-6 text-center sm:grid-cols-3'}>
        {[['4', 'repeat visits to one street'], ['₹40,000', 'spent re-patching the same spot'], ['2', 'closures residents disputed']].map(([n, l]) => (
          <div key={l}><p className="text-4xl font-extrabold">{n}</p><p className="mt-1 text-slate-300">{l}</p></div>))}
        <p className="text-sm text-slate-400 sm:col-span-3">Sample data for illustration. Real figures come from your own complaint history.</p>
      </section>

      <section className="py-20">
        <h2 className="text-3xl font-bold">Built for people who need proof</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {customers.map(([t, d]) => (<div key={t} className={card}><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-slate-300">{d}</p></div>))}
        </div>
      </section>

      <section className="rounded-3xl border border-teal-400/30 bg-teal-400/10 p-10 text-center">
        <h2 className="text-3xl font-bold">See what the agent remembers</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">Open a real-looking street history and watch how the fifth complaint is handled.</p>
        <Link to="/timeline" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-teal-300">Open the timeline <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </div>
  )
}
