import pandas as pd


def prepare_daily_data(df):

    # -----------------------------------------
    # 1. Convert date and quantity
    # -----------------------------------------

    df["created_at"] = pd.to_datetime(
        df["created_at"],
        errors="coerce"
    )

    df["quantity"] = pd.to_numeric(
        df["quantity"],
        errors="coerce"
    )

    # Remove invalid records
    df = df.dropna(
        subset=["created_at", "quantity"]
    )

    # -----------------------------------------
    # 2. Remove cancelled orders
    # -----------------------------------------

    df["status"] = df["status"].astype(str)

    df = df[
        df["status"].str.upper() != "CANCELLED"
    ]

    # -----------------------------------------
    # 3. Extract date
    # -----------------------------------------

    df["date"] = df["created_at"].dt.date

    # -----------------------------------------
    # 4. Calculate daily food demand
    # -----------------------------------------

    daily = (
        df.groupby(
            [
                "date",
                "food_name",
                "canteen_id"
            ],
            as_index=False
        )["quantity"]
        .sum()
    )

    daily = daily.rename(
        columns={
            "quantity": "daily_quantity"
        }
    )

    # Convert date to datetime
    daily["date"] = pd.to_datetime(
        daily["date"]
    )

    # -----------------------------------------
    # 5. Sort data
    # -----------------------------------------

    daily = daily.sort_values(
        [
            "food_name",
            "canteen_id",
            "date"
        ]
    ).reset_index(drop=True)

    # -----------------------------------------
    # 6. Calendar features
    # -----------------------------------------

    daily["day_of_week"] = (
        daily["date"].dt.dayofweek
    )

    daily["month"] = (
        daily["date"].dt.month
    )

    daily["day_of_month"] = (
        daily["date"].dt.day
    )

    daily["is_weekend"] = (
        daily["day_of_week"] >= 5
    ).astype(int)

    # -----------------------------------------
    # 7. Previous demand features
    # -----------------------------------------

    # Previous day demand
    daily["lag_1"] = (
        daily
        .groupby(
            [
                "food_name",
                "canteen_id"
            ]
        )["daily_quantity"]
        .shift(1)
    )

    # Demand from 7 previous observations
    daily["lag_7"] = (
        daily
        .groupby(
            [
                "food_name",
                "canteen_id"
            ]
        )["daily_quantity"]
        .shift(7)
    )

    # -----------------------------------------
    # 8. Rolling 7-day average
    # -----------------------------------------

    daily["rolling_7"] = (
        daily
        .groupby(
            [
                "food_name",
                "canteen_id"
            ]
        )["daily_quantity"]
        .transform(
            lambda x:
            x.shift(1)
             .rolling(
                 window=7,
                 min_periods=1
             )
             .mean()
        )
    )

    # -----------------------------------------
    # 9. Remove rows without previous history
    # -----------------------------------------

    daily = daily.dropna(
        subset=[
            "lag_1",
            "rolling_7"
        ]
    )

    return daily