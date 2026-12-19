import seed from '../../../data/seed_complaints.json'

export const streets = [...new Map(seed.map(e => [e.street, { name: e.street, area: e.area, category: e.category }])).values()]

// TODO: swap for Hindsight recall() via the backend
export const recall = street => seed.filter(e => e.street === street).sort((a, b) => a.date.localeCompare(b.date))

// TODO: swap for Hindsight retain()
export const retain = async event => event

// TODO: swap for Hindsight reflect() + LLM reasoning
export function reflect(events) {
  const n = t => events.filter(e => e.type === t).length
  const complaints = n('complaint'), disputes = n('dispute'), promises = n('promise'), verified = n('verified')
  let decision = 'Log as a new ticket', level = 'low'
  if (complaints >= 4 || disputes >= 2) { decision = 'Escalate to the Ward Engineer'; level = 'high' }
  else if (complaints >= 2) { decision = 'Link to earlier reports and remind the officer'; level = 'mid' }
  const reasons = [
    complaints + ' complaints at this location',
    promises + ' promises on record',
    disputes ? disputes + ' closures disputed by residents' : 'No disputed closures',
  ]
  if (verified) reasons.push(verified + ' fix confirmed by residents')
  return { complaints, disputes, promises, verified, decision, level, reasons }
}
export const fmt = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
