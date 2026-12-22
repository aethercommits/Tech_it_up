"""Seed script to populate SQLite database from database/seed_data.json."""
import json
from pathlib import Path
from backend.db import init_db, get_conn

SEED_PATH = Path(__file__).resolve().parent.parent / "database" / "seed_data.json"


def run_seed() -> None:
    init_db()
    if not SEED_PATH.exists():
        return
    data = json.loads(SEED_PATH.read_text(encoding="utf-8"))
    with get_conn() as conn:
        for ach in data.get("achievements", []):
            conn.execute(
                """
                INSERT OR IGNORE INTO achievements (code, title, description, xp_bonus)
                VALUES (?, ?, ?, ?)
                """,
                (ach["id"], ach["title"], ach["description"], ach.get("xpBonus", 100)),
            )
        conn.commit()
    print(f"Seeded {len(data.get('achievements', []))} achievements into academy.db")


if __name__ == "__main__":
    run_seed()
