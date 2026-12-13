import joblib
from pathlib import Path

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error

from database.queries import fetch_order_history
from model.features import prepare_daily_data


MODEL_PATH = Path("model_files/demand_model.pkl")


def train_model():

    print("\n========================================")
    print(" CampusFlow Vendor Demand Forecasting")
    print("========================================")

    # -----------------------------------------
    # 1. Fetch data from Oracle
    # -----------------------------------------

    print("\nFetching order history from Oracle...")

    df = fetch_order_history()

    print("Total order records:", len(df))

    if df.empty:
        raise ValueError(
            "No order history found in the database."
        )

    # -----------------------------------------
    # 2. Prepare daily demand data
    # -----------------------------------------

    print("\nPreparing daily demand data...")

    daily = prepare_daily_data(df)

    print(
        "Daily training records:",
        len(daily)
    )

    if len(daily) < 20:
        raise ValueError(
            "Not enough historical data to train the model."
        )

    # -----------------------------------------
    # 3. Select features
    # -----------------------------------------

    features = [
        "food_name",
        "canteen_id",
        "day_of_week",
        "month",
        "day_of_month",
        "is_weekend",
        "lag_1",
        "lag_7",
        "rolling_7"
    ]

    target = "daily_quantity"

    X = daily[features]
    y = daily[target]

    # -----------------------------------------
    # 4. Time-based train/test split
    # -----------------------------------------

    split_index = int(len(daily) * 0.8)

    X_train = X.iloc[:split_index]
    X_test = X.iloc[split_index:]

    y_train = y.iloc[:split_index]
    y_test = y.iloc[split_index:]

    print("\nTraining records:", len(X_train))
    print("Testing records :", len(X_test))

    # -----------------------------------------
    # 5. Categorical features
    # -----------------------------------------

    categorical_features = [
        "food_name",
        "canteen_id"
    ]

    preprocessor = ColumnTransformer(
        transformers=[
            (
                "categorical",
                OneHotEncoder(
                    handle_unknown="ignore"
                ),
                categorical_features
            )
        ],
        remainder="passthrough"
    )

    # -----------------------------------------
    # 6. Random Forest model
    # -----------------------------------------

    model = RandomForestRegressor(
        n_estimators=200,
        random_state=42
    )

    pipeline = Pipeline(
        steps=[
            (
                "preprocessor",
                preprocessor
            ),
            (
                "model",
                model
            )
        ]
    )

    # -----------------------------------------
    # 7. Train
    # -----------------------------------------

    print("\nTraining Random Forest model...")

    pipeline.fit(
        X_train,
        y_train
    )

    print("Training completed.")

    # -----------------------------------------
    # 8. Evaluate
    # -----------------------------------------

    print("\nEvaluating model...")

    predictions = pipeline.predict(X_test)

    mae = mean_absolute_error(
        y_test,
        predictions
    )

    rmse = mean_squared_error(
        y_test,
        predictions
    ) ** 0.5

    print("\n========================================")
    print(" Model Evaluation")
    print("========================================")
    print("MAE :", round(mae, 2))
    print("RMSE:", round(rmse, 2))

    # -----------------------------------------
    # 9. Create model directory
    # -----------------------------------------

    MODEL_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    # -----------------------------------------
    # 10. Save trained model
    # -----------------------------------------

    joblib.dump(
        pipeline,
        MODEL_PATH
    )

    print("\n========================================")
    print(" Model saved successfully!")
    print("========================================")
    print(
        f"Model location: {MODEL_PATH}"
    )


if __name__ == "__main__":
    train_model()