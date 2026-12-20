
import pandas as pd
import sqlite3
import os

# Load cleaned dataset
df = pd.read_csv("dataset/cleaned_dataset.csv")

# Create database connection
os.makedirs("database", exist_ok=True)

connection = sqlite3.connect("database/food_delivery.db")

# Store dataset in SQLite
df.to_sql(
    "food_orders",
    connection,
    if_exists="replace",
    index=False
)

# Verify database
cursor = connection.cursor()

cursor.execute("SELECT COUNT(*) FROM food_orders")
total_records = cursor.fetchone()[0]

print("Database created successfully!")
print("Table Name: food_orders")
print("Total Records Stored:", total_records)

# Display sample records
cursor.execute("SELECT * FROM food_orders LIMIT 5")

records = cursor.fetchall()

print("\nSample Records:")
for record in records:
    print(record)

connection.close()
