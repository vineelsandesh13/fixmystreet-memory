import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, MapPin } from 'lucide-react'
import { submitReport } from '../lib/api'

const categories = ['pothole', 'drain overflow', 'garbage', 'streetlight', 'other']
const field = 'mt-2 w-full rounded-xl border border-white/15 bg-[#12203a] p-3 text-white outline-none focus:border-teal-300'

export default function Report() {
  const [street, setStreet] = useState('')
  const [category, setCategory] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState(null)

  async function submit(event) {
    event.preventDefault()
    if (!street.trim() || !category || !text.trim()) return
    setSaving(true)
    setError('')
    try {
      setResult(await submitReport({ street: street.trim(), category, text: text.trim() }))
    } catch (err) {
      setError(err.message === 'Failed to fetch' ? 'Cannot reach the backend. Make sure it is running and try again.' : err.message)
    } finally {
      setSaving(false)
    }
  }

  function reset() {
    setResult(null); setStreet(''); setCategory(''); setText(''); setError('')
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      {result ? (
        <section className="rounded-2xl border border-teal-400/30 bg-white/5 p-6" aria-live="polite">
          <CheckCircle2 className="h-8 w-8 text-teal-300" />
          <h1 className="mt-4 text-2xl font-bold">Report #{result.report.id} registered</h1>
          <p className="mt-2 text-slate-300">Location: {result.report.street}</p>
          <p className="mt-2 text-slate-300">{result.similar.length} similar earlier reports found.</p>
          <p className="mt-2 text-slate-300">Decision: {result.decision.replaceAll('_', ' ')}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link className="font-semibold text-teal-300 underline" to={'/timeline?street=' + encodeURIComponent(result.report.street)}>View location history</Link>
            <button type="button" onClick={reset} className="font-semibold text-teal-300">Report another issue</button>
          </div>
        </section>
      ) : (
        <>
          <h1 className="text-3xl font-extrabold">Report a civic issue</h1>
          <p className="mt-2 text-slate-300">Enter the street and describe the problem. We will check earlier reports at that location.</p>
          <form onSubmit={submit} className="mt-6 space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6">
            <label className="block font-semibold"><span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-teal-300" /> Street or location</span>
              <input required maxLength={200} className={field} value={street} onChange={e => setStreet(e.target.value)} placeholder="e.g. Ayyappa Society Road" />
            </label>
            <label className="block font-semibold">Issue category
              <select required className={field} value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">Select a category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="block font-semibold">Description
              <textarea required maxLength={3000} rows={5} className={field} value={text} onChange={e => setText(e.target.value)} placeholder="Describe the problem and where exactly it is." />
            </label>
            {error && <p role="alert" className="text-red-300">{error}</p>}
            <button disabled={saving || !street.trim() || !category || !text.trim()} className="w-full rounded-xl bg-teal-400 px-5 py-3 font-semibold text-slate-900 disabled:opacity-40">
              {saving ? 'Submitting…' : 'Submit report'}
            </button>
          </form>
        </>
      )}
    </div>
  )
}
