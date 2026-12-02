import sqlite3

db = sqlite3.connect("prisma/dev.db")

for table in ["Product", "Slider"]:
    print(f"\n===== {table} DATES =====")

    for row in db.execute(
        f'SELECT id, createdAt, updatedAt FROM "{table}" LIMIT 3'
    ):
        print(row)

db.close()
