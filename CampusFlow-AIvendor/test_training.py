import pandas as pd
import joblib

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error

from model.features import prepare_daily_data


# -----------------------------------------
# 1. Load test data
# -----------------------------------------

print("\nLoading test data...")

df = pd.read_csv(
    "test_data/sample_orders.csv"
)

print("Original records:", len(df))


# -----------------------------------------
# 2. Prepare daily demand
# -----------------------------------------

print("\nPreparing daily demand...")

daily = prepare_daily_data(df)

print("Prepared records:", len(daily))


# -----------------------------------------
# 3. Features and target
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
# 4. Train/test split
# -----------------------------------------

split_index = int(len(daily) * 0.8)

X_train = X.iloc[:split_index]
X_test = X.iloc[split_index:]

y_train = y.iloc[:split_index]
y_test = y.iloc[split_index:]


print("\nTraining records:", len(X_train))
print("Testing records :", len(X_test))


# -----------------------------------------
# 5. Preprocessing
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
# 6. Random Forest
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

print("\nTraining Random Forest...")

pipeline.fit(
    X_train,
    y_train
)

print("Training completed.")


# -----------------------------------------
# 8. Prediction
# -----------------------------------------

predictions = pipeline.predict(
    X_test
)


# -----------------------------------------
# 9. Evaluation
# -----------------------------------------

mae = mean_absolute_error(
    y_test,
    predictions
)

rmse = mean_squared_error(
    y_test,
    predictions
) ** 0.5


print("\n================================")
print(" MODEL EVALUATION")
print("================================")

print("MAE :", round(mae, 2))
print("RMSE:", round(rmse, 2))


# -----------------------------------------
# 10. Show predictions
# -----------------------------------------

results = pd.DataFrame({
    "Actual": y_test.values,
    "Predicted": predictions.round(2)
})

print("\nPredictions:")
print(results)


# -----------------------------------------
# 11. Save model
# -----------------------------------------

model_path = "model_files/test_demand_model.pkl"

joblib.dump(
    pipeline,
    model_path
)

print("\n================================")
print(" MODEL SAVED")
print("================================")

print(
    "Saved to:",
    model_path
)