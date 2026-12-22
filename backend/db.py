"""SQLite persistence layer for AI Engineer Academy FastAPI backend."""
import sqlite3
import json
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DB_PATH = ROOT_DIR / "database" / "academy.db"
SCHEMA_PATH = ROOT_DIR / "database" / "schema.sql"


def get_conn() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    if not SCHEMA_PATH.exists():
        return
    with get_conn() as conn:
        conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
        conn.execute(
            """
            INSERT OR IGNORE INTO users (id, display_name, xp, level, streak_days, minutes_studied)
            VALUES (1, 'AI Explorer', 0, 1, 1, 0)
            """
        )
        conn.commit()


def get_progress(user_id: int = 1) -> dict:
    with get_conn() as conn:
        user = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        completed = [
            r["lesson_slug"]
            for r in conn.execute("SELECT lesson_slug FROM lesson_progress WHERE user_id = ? AND completed = 1", (user_id,)).fetchall()
        ]
        projects = [
            r["project_slug"]
            for r in conn.execute("SELECT project_slug FROM project_progress WHERE user_id = ? AND completed = 1", (user_id,)).fetchall()
        ]
        bookmarks = [
            r["lesson_slug"]
            for r in conn.execute("SELECT lesson_slug FROM bookmarks WHERE user_id = ?", (user_id,)).fetchall()
        ]
        notes = {
            r["lesson_slug"]: r["content"]
            for r in conn.execute("SELECT lesson_slug, content FROM notes WHERE user_id = ?", (user_id,)).fetchall()
        }
        return {
            "user": dict(user) if user else {"display_name": "AI Explorer", "xp": 0, "level": 1, "streak_days": 1, "minutes_studied": 0},
            "completedLessons": completed,
            "completedProjects": projects,
            "bookmarks": bookmarks,
            "notes": notes,
        }


def save_lesson_complete(slug: str, xp_reward: int = 120, user_id: int = 1) -> dict:
    with get_conn() as conn:
        existing = conn.execute(
            "SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_slug = ?",
            (user_id, slug),
        ).fetchone()
        conn.execute(
            """
            INSERT INTO lesson_progress (user_id, lesson_slug, completed, xp_earned)
            VALUES (?, ?, 1, ?)
            ON CONFLICT(user_id, lesson_slug) DO UPDATE SET completed = 1
            """,
            (user_id, slug, xp_reward),
        )
        if not existing or not existing["completed"]:
            conn.execute(
                "UPDATE users SET xp = xp + ?, minutes_studied = minutes_studied + 20, level = 1 + ((xp + ?) / 500) WHERE id = ?",
                (xp_reward, xp_reward, user_id),
            )
        conn.commit()
    return get_progress(user_id)


def save_note(slug: str, content: str, user_id: int = 1) -> None:
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO notes (user_id, lesson_slug, content)
            VALUES (?, ?, ?)
            ON CONFLICT(user_id, lesson_slug) DO UPDATE SET content = excluded.content, updated_at = CURRENT_TIMESTAMP
            """,
            (user_id, slug, content),
        )
        conn.commit()
