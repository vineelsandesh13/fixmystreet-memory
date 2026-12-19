import express from 'express'
import cors from 'cors'
import { recall, retain, reflect, similarity, streets } from './memory.js'

const app = express()
app.use(cors(), express.json())
app.get('/api/streets', (_req, res) => res.json(streets()))
app.get('/api/recall', (req, res) => res.json(recall(req.query.street)))

app.post('/api/report', (req, res, next) => {
  const { street, category, text } = req.body ?? {}
  if (![street, category, text].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Street, category and description are required.' })
  }
  try {
    const location = street.trim()
    const history = recall(location)
    const similar = history.filter(e => e.type === 'complaint' &&
      e.category === category.trim() && similarity(e.text, text) > 0.1)
    const report = retain({ street: location, category: category.trim(), text: text.trim(),
      type: 'complaint', date: new Date().toISOString().slice(0, 10), actor: 'Citizen' })
    const verdict = reflect([...history, report])
    res.status(201).json({ report, similar, ...verdict })
  } catch (error) {
    next(error)
  }
})
app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(500).json({ error: 'Could not save the report. Please try again.' })
})
app.listen(4000, () => console.log('API on http://localhost:4000'))
