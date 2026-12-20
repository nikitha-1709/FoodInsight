
import sqlite3

connection = sqlite3.connect("database/food_delivery.db")

cursor = connection.cursor()

queries = [
    ("Total Orders",
     "SELECT COUNT(*) FROM food_orders"),

    ("Popular Cuisines",
     """SELECT cuisine_type, COUNT(*)
        FROM food_orders
        GROUP BY cuisine_type
        ORDER BY COUNT(*) DESC"""),

    ("Top 5 Restaurants",
     """SELECT restaurant_name, COUNT(*)
        FROM food_orders
        GROUP BY restaurant_name
        ORDER BY COUNT(*) DESC
        LIMIT 5"""),

    ("Average Delivery Time by Day",
     """SELECT day_of_the_week, ROUND(AVG(delivery_time), 2)
        FROM food_orders
        GROUP BY day_of_the_week"""),

    ("Average Restaurant Rating",
     """SELECT ROUND(AVG(rating), 2)
        FROM food_orders
        WHERE rating IS NOT NULL"""),

    ("Revenue by Cuisine",
     """SELECT cuisine_type, ROUND(SUM(cost_of_the_order), 2)
        FROM food_orders
        GROUP BY cuisine_type
        ORDER BY SUM(cost_of_the_order) DESC""")
]

for title, query in queries:
    print("\n==========", title, "==========")

    cursor.execute(query)

    for row in cursor.fetchall():
        print(row)

connection.close()

print("\nAll SQL queries executed successfully!")
