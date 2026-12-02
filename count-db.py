import sqlite3

db = sqlite3.connect("prisma/dev.db")

tables = db.execute("""
SELECT name FROM sqlite_master
WHERE type='table' AND name NOT LIKE 'sqlite_%'
ORDER BY name
""").fetchall()

for (table,) in tables:
    count = db.execute(
        f'SELECT COUNT(*) FROM "{table}"'
    ).fetchone()[0]
    print(f"{table}: {count}")

db.close()
