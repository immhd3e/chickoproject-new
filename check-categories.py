import sqlite3

db = sqlite3.connect("prisma/dev.db")
db.row_factory = sqlite3.Row

print("===== CATEGORIES =====")
for c in db.execute("SELECT id, slug, title, sort FROM Category ORDER BY sort, id"):
    print(dict(c))

print("\n===== PRODUCT TYPES =====")
for t in db.execute("""
    SELECT ProductType.id, ProductType.title, ProductType.slug,
           Category.title AS category
    FROM ProductType
    JOIN Category ON Category.id = ProductType.categoryId
    ORDER BY Category.sort, ProductType.id
"""):
    print(dict(t))

db.close()
