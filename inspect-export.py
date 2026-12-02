import json

with open("sqlite-export.json", encoding="utf-8") as f:
    data = json.load(f)

print("===== EXPORTED COLUMNS =====")

for table, rows in data.items():
    print(f"\n{table}: {len(rows)} rows")

    if rows:
        for column, value in rows[0].items():
            print(f"  {column}: {type(value).__name__}")
