from typing import List
from fastapi import FastAPI
from pydantic import BaseModel

from model.predictor import predict_demand, predict_demand_batch


app = FastAPI(
    title="CampusFlow Vendor Demand Forecasting API"
)


class DemandRequest(BaseModel):
    food_name: str
    canteen_id: int
    day_of_week: int
    month: int
    day_of_month: int
    is_weekend: int
    lag_1: float
    lag_7: float
    rolling_7: float


@app.get("/")
def home():
    return {
        "message": "CampusFlow Vendor AI is running"
    }


@app.post("/predict-demand")
def predict(request: DemandRequest):
    prediction = predict_demand(
        food_name=request.food_name,
        canteen_id=request.canteen_id,
        day_of_week=request.day_of_week,
        month=request.month,
        day_of_month=request.day_of_month,
        is_weekend=request.is_weekend,
        lag_1=request.lag_1,
        lag_7=request.lag_7,
        rolling_7=request.rolling_7
    )

    return {
        "food_name": request.food_name,
        "canteen_id": request.canteen_id,
        "predicted_quantity": prediction
    }


@app.post("/predict-demand-batch")
def predict_batch(requests: List[DemandRequest]):
    raw_dicts = [req.dict() for req in requests]
    predictions = predict_demand_batch(raw_dicts)
    return [
        {
            "food_name": req.food_name,
            "canteen_id": req.canteen_id,
            "predicted_quantity": pred
        }
        for req, pred in zip(requests, predictions)
    ]