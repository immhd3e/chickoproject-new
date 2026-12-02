import sqlite3
import json
from pathlib import Path

db = sqlite3.connect("prisma/dev.db")
db.row_factory = sqlite3.Row

tables = [
    "Category",
    "ProductType",
    "Product",
    "Collection",
    "CollectionItem",
    "Portfolio",
    "Order",
    "OrderItem",
    "Consultation",
    "Slider",
    "AboutPage",
    "ProductPart",
]

existing = {
    row["name"]
    for row in db.execute("""
        SELECT name FROM sqlite_master
        WHERE type='table'
    """)
}

export_data = {}

print("===== SQLITE EXPORT =====")

for table in tables:
    if table not in existing:
        print(f"{table}: TABLE NOT FOUND - skipped")
        continue

    rows = db.execute(
        f'SELECT * FROM "{table}"'
    ).fetchall()

    export_data[table] = [dict(row) for row in rows]
    print(f"{table}: {len(rows)} rows exported")

output = Path("sqlite-export.json")
output.write_text(
    json.dumps(export_data, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print("\nExport file:", output.resolve())
print("Export completed successfully.")

db.close()
