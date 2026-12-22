"""FastAPI backend for AI Engineer Academy."""
from typing import Dict, Any, Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.sandbox import execute_python_safely
from backend.tutor_engine import generate_tutor_reply
from backend.db import init_db, get_progress, save_lesson_complete, save_note

app = FastAPI(title="AI Engineer Academy API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    init_db()


class ExecuteRequest(BaseModel):
    code: str


class TutorRequest(BaseModel):
    message: str
    mode: str = "explain"
    context: Optional[Dict[str, Any]] = None


class CompleteLessonRequest(BaseModel):
    slug: str
    xp_reward: int = 120


class NoteRequest(BaseModel):
    slug: str
    content: str


@app.get("/api/health")
def health() -> Dict[str, Any]:
    return {"status": "ok", "service": "AI Engineer Academy FastAPI", "version": "1.0.0"}


@app.post("/api/execute")
def execute_code(payload: ExecuteRequest) -> Dict[str, Any]:
    return execute_python_safely(payload.code)


@app.post("/api/tutor")
def tutor_chat(payload: TutorRequest) -> Dict[str, Any]:
    return generate_tutor_reply(payload.message, payload.mode, payload.context)


@app.get("/api/progress")
def read_progress() -> Dict[str, Any]:
    return get_progress(1)


@app.post("/api/progress/complete")
def complete_lesson(payload: CompleteLessonRequest) -> Dict[str, Any]:
    return save_lesson_complete(payload.slug, payload.xp_reward, 1)


@app.post("/api/notes")
def update_note(payload: NoteRequest) -> Dict[str, Any]:
    save_note(payload.slug, payload.content, 1)
    return {"ok": True, "slug": payload.slug}
