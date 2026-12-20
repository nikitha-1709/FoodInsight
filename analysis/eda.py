
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os

# Load cleaned dataset
df = pd.read_csv("dataset/cleaned_dataset.csv")

# Create output folder
os.makedirs("analysis/charts", exist_ok=True)

sns.set_theme(style="whitegrid")

# ---------------------------------
# 1. Orders by Cuisine Type
# ---------------------------------
plt.figure(figsize=(10, 6))

cuisine_orders = df["cuisine_type"].value_counts()

sns.barplot(
    x=cuisine_orders.index,
    y=cuisine_orders.values
)

plt.title("Number of Orders by Cuisine Type")
plt.xlabel("Cuisine Type")
plt.ylabel("Number of Orders")
plt.xticks(rotation=45)

plt.tight_layout()
plt.savefig("analysis/charts/orders_by_cuisine.png")
plt.show()


# ---------------------------------
# 2. Food Preparation Time
# ---------------------------------
plt.figure(figsize=(8, 5))

sns.histplot(
    df["food_preparation_time"],
    bins=20,
    kde=True
)

plt.title("Food Preparation Time Distribution")
plt.xlabel("Preparation Time (Minutes)")
plt.ylabel("Frequency")

plt.tight_layout()
plt.savefig("analysis/charts/preparation_time.png")
plt.show()


# ---------------------------------
# 3. Delivery Time Distribution
# ---------------------------------
plt.figure(figsize=(8, 5))

sns.histplot(
    df["delivery_time"],
    bins=20,
    kde=True
)

plt.title("Delivery Time Distribution")
plt.xlabel("Delivery Time (Minutes)")
plt.ylabel("Frequency")

plt.tight_layout()
plt.savefig("analysis/charts/delivery_time.png")
plt.show()


# ---------------------------------
# 4. Restaurant Ratings
# ---------------------------------
plt.figure(figsize=(8, 5))

rating_counts = df["rating"].value_counts().sort_index()

sns.barplot(
    x=rating_counts.index,
    y=rating_counts.values
)

plt.title("Distribution of Restaurant Ratings")
plt.xlabel("Rating")
plt.ylabel("Number of Orders")

plt.tight_layout()
plt.savefig("analysis/charts/restaurant_ratings.png")
plt.show()


# ---------------------------------
# Summary Statistics
# ---------------------------------
print("\n========== FOOD DELIVERY ANALYSIS ==========")

print("Total Orders:", df["order_id"].nunique())

print(
    "Average Order Cost:",
    round(df["cost_of_the_order"].mean(), 2)
)

print(
    "Average Food Preparation Time:",
    round(df["food_preparation_time"].mean(), 2),
    "minutes"
)

print(
    "Average Delivery Time:",
    round(df["delivery_time"].mean(), 2),
    "minutes"
)

print("\nEDA Completed Successfully!")
