
-- Query 1: Total number of food orders
SELECT COUNT(*) AS total_orders
FROM food_orders;


-- Query 2: Most popular cuisines
SELECT cuisine_type, COUNT(*) AS total_orders
FROM food_orders
GROUP BY cuisine_type
ORDER BY total_orders DESC;


-- Query 3: Top 5 restaurants by number of orders
SELECT restaurant_name, COUNT(*) AS total_orders
FROM food_orders
GROUP BY restaurant_name
ORDER BY total_orders DESC
LIMIT 5;


-- Query 4: Average delivery time by day
SELECT day_of_the_week,
       ROUND(AVG(delivery_time), 2) AS avg_delivery_time
FROM food_orders
GROUP BY day_of_the_week;


-- Query 5: Average restaurant rating
SELECT ROUND(AVG(rating), 2) AS average_rating
FROM food_orders
WHERE rating IS NOT NULL;


-- Query 6: Total revenue by cuisine
SELECT cuisine_type,
       ROUND(SUM(cost_of_the_order), 2) AS total_revenue
FROM food_orders
GROUP BY cuisine_type
ORDER BY total_revenue DESC;
