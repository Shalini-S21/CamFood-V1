import pandas as pd

from model.features import prepare_daily_data


df = pd.read_csv(
    "test_data/sample_orders.csv"
)

print("\nOriginal data:")
print(df.head())

daily = prepare_daily_data(df)

print("\nPrepared daily demand:")
print(daily)

print("\nColumns:")
print(daily.columns.tolist())