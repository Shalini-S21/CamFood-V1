from model.predictor import predict_demand


prediction = predict_demand(
    food_name="Biryani",
    canteen_id=1,
    day_of_week=0,
    month=2,
    day_of_month=2,
    is_weekend=0,
    lag_1=180,
    lag_7=170,
    rolling_7=175
)


print("\n================================")
print(" DEMAND PREDICTION")
print("================================")

print("Food       : Biryani")
print("Canteen ID : 1")
print("Predicted  :", prediction, "portions")