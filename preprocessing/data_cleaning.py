
import pandas as pd
import numpy as np
import os

# Load dataset
file_path = "food_order.csv"
df = pd.read_csv(file_path)

print("Original Dataset Shape:", df.shape)

# 1. Remove duplicate records
df.drop_duplicates(inplace=True)

# Remove duplicate order IDs if present
if "order_id" in df.columns:
    df.drop_duplicates(subset=["order_id"], inplace=True)

# 2. Handle inconsistent text data
text_columns = df.select_dtypes(include=["object"]).columns

for col in text_columns:
    df[col] = df[col].str.strip()

# 3. Handle missing values
for col in df.columns:
    if df[col].isnull().sum() > 0:

        if pd.api.types.is_numeric_dtype(df[col]):
            df[col] = df[col].fillna(df[col].median())
        else:
            mode_value = df[col].mode()

            if not mode_value.empty:
                df[col] = df[col].fillna(mode_value[0])

# 4. Handle rating values
if "rating" in df.columns:
    df["rating"] = df["rating"].replace("Not given", np.nan)
    df["rating"] = pd.to_numeric(df["rating"], errors="coerce")

# 5. Handle outliers using IQR capping
numeric_columns = df.select_dtypes(include=np.number).columns

for col in numeric_columns:
    if col not in ["order_id", "customer_id", "rating"]:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)

        IQR = Q3 - Q1

        lower_limit = Q1 - 1.5 * IQR
        upper_limit = Q3 + 1.5 * IQR

        df[col] = df[col].clip(
            lower=lower_limit,
            upper=upper_limit
        )

# 6. Encode categorical columns
categorical_columns = df.select_dtypes(
    include=["object"]
).columns

encoded_df = pd.get_dummies(
    df,
    columns=categorical_columns,
    dtype=int
)

# 7. Save cleaned dataset
os.makedirs("dataset", exist_ok=True)

df.to_csv("dataset/cleaned_dataset.csv", index=False)

# Save encoded dataset separately
encoded_df.to_csv("dataset/encoded_dataset.csv", index=False)

# Display results
print("\nData Cleaning Completed!")

print("\nCleaned Dataset Shape:", df.shape)

print("\nMissing Values:")
print(df.isnull().sum())

print("\nCleaned Dataset Preview:")
print(df.head())

print("\nFiles Saved:")
print("1. dataset/cleaned_dataset.csv")
print("2. dataset/encoded_dataset.csv")
