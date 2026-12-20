 
from flask import Flask, jsonify, send_from_directory
import sqlite3
import os

# ============================================
# PROJECT PATHS
# ============================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATABASE_PATH = os.path.join(
    BASE_DIR,
    "database",
    "food_delivery.db"
)

FRONTEND_PATH = os.path.join(
    BASE_DIR,
    "frontend"
)

# ============================================
# FLASK APPLICATION
# ============================================

app = Flask(
    __name__,
    static_folder=FRONTEND_PATH,
    static_url_path=""
)

# ============================================
# DATABASE CONNECTION
# ============================================

def get_db_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


# ============================================
# HOME PAGE
# ============================================

@app.route("/")
def home():
    return send_from_directory(
        FRONTEND_PATH,
        "index.html"
    )


# ============================================
# API 1: DASHBOARD SUMMARY
# ============================================

@app.route("/api/summary")
def summary():

    connection = get_db_connection()

    data = connection.execute("""
        SELECT
            COUNT(*) AS total_orders,
            ROUND(SUM(cost_of_the_order), 2) AS total_revenue,
            ROUND(AVG(delivery_time), 2) AS average_delivery_time,
            ROUND(AVG(food_preparation_time), 2) AS average_preparation_time,
            ROUND(AVG(rating), 2) AS average_rating
        FROM food_orders
    """).fetchone()

    connection.close()

    return jsonify(dict(data))


# ============================================
# API 2: ORDERS BY CUISINE
# ============================================

@app.route("/api/cuisines")
def cuisines():

    connection = get_db_connection()

    data = connection.execute("""
        SELECT
            cuisine_type,
            COUNT(*) AS total_orders,
            ROUND(SUM(cost_of_the_order), 2) AS total_revenue
        FROM food_orders
        GROUP BY cuisine_type
        ORDER BY total_orders DESC
    """).fetchall()

    connection.close()

    return jsonify([
        dict(row) for row in data
    ])


# ============================================
# API 3: TOP RESTAURANTS
# ============================================

@app.route("/api/restaurants")
def restaurants():

    connection = get_db_connection()

    data = connection.execute("""
        SELECT
            restaurant_name,
            COUNT(*) AS total_orders,
            ROUND(AVG(rating), 2) AS average_rating
        FROM food_orders
        GROUP BY restaurant_name
        ORDER BY total_orders DESC
        LIMIT 10
    """).fetchall()

    connection.close()

    return jsonify([
        dict(row) for row in data
    ])


# ============================================
# API 4: DELIVERY TIME BY DAY
# ============================================

@app.route("/api/delivery-time")
def delivery_time():

    connection = get_db_connection()

    data = connection.execute("""
        SELECT
            day_of_the_week,
            ROUND(AVG(delivery_time), 2) AS average_delivery_time
        FROM food_orders
        GROUP BY day_of_the_week
    """).fetchall()

    connection.close()

    return jsonify([
        dict(row) for row in data
    ])


# ============================================
# API 5: RESTAURANT RATING DISTRIBUTION
# ============================================

@app.route("/api/ratings")
def ratings():

    connection = get_db_connection()

    data = connection.execute("""
        SELECT
            rating,
            COUNT(*) AS total_orders
        FROM food_orders
        WHERE rating IS NOT NULL
        GROUP BY rating
        ORDER BY rating
    """).fetchall()

    connection.close()

    return jsonify([
        dict(row) for row in data
    ])


# ============================================
# RUN APPLICATION
# LOCAL + RENDER DEPLOYMENT
# ============================================

if __name__ == "__main__":

    port = int(os.environ.get("PORT", 5000))

    print("======================================")
    print(" FoodInsight - Food Delivery Analysis ")
    print("======================================")
    print(f"Website: http://127.0.0.1:{port}")
    print(f"Database: {DATABASE_PATH}")

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )
