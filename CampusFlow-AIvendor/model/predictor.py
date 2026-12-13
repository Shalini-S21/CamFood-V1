import joblib
from pathlib import Path
import pandas as pd


MODEL_PATH = Path("model_files/demand_model.pkl")
_cached_model = None


def load_model():
    global _cached_model
    if _cached_model is None:
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                "Model not found. Please train the model first."
            )
        _cached_model = joblib.load(MODEL_PATH)
    return _cached_model


def predict_demand(
    food_name,
    canteen_id,
    day_of_week,
    month,
    day_of_month,
    is_weekend,
    lag_1,
    lag_7,
    rolling_7
):
    model = load_model()

    input_data = pd.DataFrame([
        {
            "food_name": food_name,
            "canteen_id": canteen_id,
            "day_of_week": day_of_week,
            "month": month,
            "day_of_month": day_of_month,
            "is_weekend": is_weekend,
            "lag_1": lag_1,
            "lag_7": lag_7,
            "rolling_7": rolling_7
        }
    ])

    prediction = model.predict(input_data)
    return round(float(prediction[0]), 2)


def predict_demand_batch(items: list):
    if not items:
        return []
    model = load_model()
    input_data = pd.DataFrame(items)
    predictions = model.predict(input_data)
    return [round(float(p), 2) for p in predictions]