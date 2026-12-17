# FixMyStreet Memory

An AI civic accountability platform that remembers every complaint, promise and "resolved" claim, so repeat issues are escalated automatically and false closures are caught by citizens.

## Problem
Civic complaints in Indian cities are handled as isolated tickets. No system remembers earlier complaints, promised deadlines, "resolved" claims or citizen disputes. The same pothole or drain is reported repeatedly, closed without verification and repaired again at repeated cost.

## Solution
Each new report triggers a recall of the location's full history through the Hindsight memory layer. The agent detects duplicates, checks promises, flags false closures and escalates with evidence. It works even if officers never respond: silence is recorded as evidence of neglect.

## Features
- Photo + map-pin reporting
- Multilingual duplicate detection (Telugu, Hindi, English)
- Hindsight memory: complaints, promises, department responses, citizen verdicts
- Promise / SLA tracking
- False-closure detection
- Auto-escalation letters citing full history
- Repeat-offender heatmap
- Repeat-cost calculator and contractor reliability score
- Proof Pack PDF export

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React, Leaflet, OpenStreetMap |
| Backend | Node.js, Express, MongoDB |
| AI / Memory | Python, FastAPI, scikit-learn / embeddings, LLM, Hindsight |
| Images | Cloudinary |

## Project Structure
- `frontend/` React app
- `backend/` Node API and database models
- `ai-service/` FastAPI service (duplicates, memory, escalation)
- `data/` seed complaints for the demo
- `docs/` abstract and problem statement
- `demo/` demo script

## Getting Started
1. Clone the repo and copy `.env.example` to `.env`
2. `cd ai-service && pip install -r requirements.txt && uvicorn main:app --reload`
3. `cd backend && npm install && npm start`
4. `cd frontend && npm install && npm run dev`

## Demo
Demo video and screenshots coming soon.

## Author
Sandesh
