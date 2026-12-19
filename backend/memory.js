import { existsSync, readFileSync, writeFileSync, renameSync } from 'fs'

const seed = JSON.parse(readFileSync(new URL('../data/seed_complaints.json', import.meta.url), 'utf8'))
const reportsFile = new URL('./reports.json', import.meta.url)
const reports = existsSync(reportsFile) ? JSON.parse(readFileSync(reportsFile, 'utf8')) : []
const events = [...seed, ...reports]

export const recall = street => events.filter(e => e.street.toLowerCase() === String(street ?? '').trim().toLowerCase())
export const streets = () => [...new Set(events.map(e => e.street))].sort()

export function retain(event) {
  const record = { ...event, id: Math.max(0, ...events.map(e => Number(e.id) || 0)) + 1 }
  const next = [...reports, record]
  const temporary = new URL('./reports.json.tmp', import.meta.url)
  writeFileSync(temporary, JSON.stringify(next, null, 2), 'utf8')
  renameSync(temporary, reportsFile)
  reports.push(record)
  events.push(record)
  return record
}

export function reflect(list) {
  const c = list.filter(e => e.type === 'complaint').length
  const d = list.filter(e => e.type === 'dispute').length
  return { complaints: c, disputes: d, decision: c >= 4 || d >= 2 ? 'escalate' : c >= 2 ? 'link_and_remind' : 'log' }
}

const words = s => new Set(s.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean))
export function similarity(a, b) {
  const x = words(a), y = words(b)
  return [...x].filter(w => y.has(w)).length / (new Set([...x, ...y]).size || 1)
}
