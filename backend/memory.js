import { readFileSync } from 'fs'
const events = JSON.parse(readFileSync(new URL('../data/seed_complaints.json', import.meta.url)))
// TODO: replace these three stubs with Hindsight retain / recall / reflect calls
export const recall = street => events.filter(e => e.street === street)
export const retain = e => { events.push({ id: events.length + 1, ...e }); return e }
export function reflect(list) {
  const c = list.filter(e => e.type === 'complaint').length, d = list.filter(e => e.type === 'dispute').length
  return { complaints: c, disputes: d, decision: c >= 4 || d >= 2 ? 'escalate' : c >= 2 ? 'link_and_remind' : 'log' }
}
const words = s => new Set(s.toLowerCase().split(/\W+/).filter(Boolean))
export const similarity = (a, b) => { const x = words(a), y = words(b); return [...x].filter(w => y.has(w)).length / (new Set([...x, ...y]).size || 1) }
