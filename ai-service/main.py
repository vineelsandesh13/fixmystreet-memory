from fastapi import FastAPI
from memory import recall, reflect
app = FastAPI()
def jaccard(a, b):
    x, y = set(a.lower().split()), set(b.lower().split()); return len(x & y) / max(len(x | y), 1)
@app.post("/duplicate")  # TODO: swap for multilingual embeddings
def duplicate(body: dict):
    h = recall(body["street"]); return [e for e in h if e["type"] == "complaint" and jaccard(e["text"], body["text"]) > 0.1]
@app.post("/letter")  # TODO: swap for an LLM-drafted letter
def letter(body: dict):
    h = recall(body["street"]); r = reflect(h)
    return {"letter": f"To the Ward Engineer: {r['complaints']} complaints and {r['disputes']} disputed closures are on record for {body['street']}. Please act."}
