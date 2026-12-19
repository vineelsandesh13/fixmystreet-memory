# TODO: replace these stubs with the Hindsight client (retain / recall / reflect)
import json, pathlib
EVENTS = json.loads((pathlib.Path(__file__).parent.parent / "data" / "seed_complaints.json").read_text(encoding="utf-8"))
def recall(street): return [e for e in EVENTS if e["street"] == street]
def retain(event): EVENTS.append(event); return event
def reflect(history):
    c = sum(e["type"] == "complaint" for e in history); d = sum(e["type"] == "dispute" for e in history)
    return {"complaints": c, "disputes": d, "decision": "escalate" if c >= 4 or d >= 2 else "log"}
