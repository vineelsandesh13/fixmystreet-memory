const base = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')

async function request(path, options) {
  const response = await fetch(base + path, options)
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.')
  return data
}

export const getStreets = () => request('/api/streets')
export const getHistory = street => request('/api/recall?street=' + encodeURIComponent(street))
export const submitReport = report => request('/api/report', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(report),
})
