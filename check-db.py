import sqlite3

db = sqlite3.connect("prisma/dev.db")

print("===== PRODUCT TABLE =====")
result = db.execute(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name='Product'"
).fetchone()
print(result[0] if result else "Product table not found")

print("\n===== INDEXES =====")
for row in db.execute(
    "SELECT name, sql FROM sqlite_master WHERE type='index' AND tbl_name='Product'"
):
    print(row)

print("\n===== FOREIGN KEYS =====")
for row in db.execute("PRAGMA foreign_key_list(Product)"):
    print(row)

db.close()
