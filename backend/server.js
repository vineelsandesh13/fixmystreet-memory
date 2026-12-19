import express from 'express'
import cors from 'cors'
import { recall, retain, reflect, similarity } from './memory.js'
const app = express(); app.use(cors(), express.json())
app.get('/api/recall', (req, res) => res.json(recall(req.query.street)))
app.post('/api/report', (req, res) => {
  const { street, category, text } = req.body
  const history = recall(street)
  const similar = history.filter(e => e.type === 'complaint' && similarity(e.text, text) > 0.1)
  const verdict = reflect(history)
  retain({ street, category, text, type: 'complaint', date: new Date().toISOString().slice(0, 10), actor: 'Citizen' })
  res.json({ similar, ...verdict })
})
app.listen(4000, () => console.log('API on http://localhost:4000'))
