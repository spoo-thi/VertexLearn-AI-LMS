"""Optional FastAPI AI service scaffold. The runnable demo RAG endpoint is in backend/src/server.js.
This service is the separation point for moving ingestion, embeddings and model calls out of the LMS API.
"""
from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import List

app = FastAPI(title="VertexLearn AI Service", version="1.0.0", description="AI tutor and RAG service boundary")

class ChatRequest(BaseModel):
    question: str = Field(min_length=2, max_length=4000)
    course_id: str
    context: List[str] = []

@app.get("/health")
def health():
    return {"status": "healthy", "service": "vertexlearn-ai-service"}

@app.post("/v1/chat")
def chat(payload: ChatRequest):
    if not payload.context:
        return {"answer": "No course material has been supplied for this question yet.", "sources": [], "mode": "context-required"}
    excerpts = payload.context[:4]
    return {
        "answer": "Relevant course excerpts:\n\n" + "\n\n".join(excerpts) + "\n\nThis service currently exposes a context-grounded retrieval scaffold. Configure the selected LLM and embedding provider before enabling generated answers.",
        "sources": [f"context-{i+1}" for i in range(len(excerpts))],
        "mode": "retrieval-scaffold",
    }
