# CampusFlow Vendor AI

CampusFlow Vendor AI is a machine learning service that predicts the
future food demand of a campus canteen.

The system uses historical food order quantities to estimate how many
portions of a food item should be prepared for a future day.

## Features

- Historical order data processing
- Daily food demand calculation
- Calendar-based features
- Previous demand (lag) features
- Rolling average demand
- Random Forest regression
- Model evaluation using MAE and RMSE
- Saved machine learning model
- FastAPI prediction API
- Oracle database integration support

## Project Structure

CampusFlow-AIvendor/

    app/
        main.py

    config/
        database.py

    database/
        queries.py

    model/
        features.py
        train.py
        predictor.py

    model_files/
        demand_model.pkl

    test_data/
        sample_orders.csv

    test_features.py
    test_training.py
    test_prediction.py

    .env
    .env.example
    .gitignore
    requirements.txt
    README.md

## Machine Learning Workflow

Historical order data
        |
        v
Daily demand calculation
        |
        v
Feature engineering
        |
        v
Random Forest Regression
        |
        v
Model evaluation
        |
        v
Saved demand_model.pkl
        |
        v
FastAPI
        |
        v
Demand prediction

## Features Used by the Model

The model uses:

- food_name
- canteen_id
- day_of_week
- month
- day_of_month
- is_weekend
- lag_1
- lag_7
- rolling_7

### Target

The target variable is:

daily_quantity

This represents the total quantity of a food item ordered for a day.

## Model

The current prototype uses:

Random Forest Regressor

The model is trained using historical demand data.

The trained model is saved as:

model_files/demand_model.pkl

## Prototype Evaluation

The prototype was tested using sample historical data.

Training records: 45
Testing records: 12

MAE: 7.21
RMSE: 8.39

These values are based on the sample dataset and should not be
considered the final real-world model performance.

The final model should be retrained using real CampusFlow Oracle data.

## Installation

Create a virtual environment:

python -m venv venv

Activate it on Windows:

venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

## Oracle Database Configuration

The AI service supports Oracle database connectivity.

Copy:

.env.example

to:

.env

Then enter the actual Oracle database details.

Example:

ORACLE_USER=your_oracle_username
ORACLE_PASSWORD=your_oracle_password
ORACLE_DSN=localhost:1521/XEPDB1

Do not commit the .env file to Git.

## Training With Real Oracle Data

Once the CampusFlow Oracle database contains real order data,
the final model can be trained using:

python model/train.py

The training program retrieves order history from Oracle,
prepares the data, trains the Random Forest model and saves:

model_files/demand_model.pkl

## Starting the FastAPI Server

Run:

uvicorn app.main:app --reload

The API will be available at:

http://127.0.0.1:8000

Swagger API documentation:

http://127.0.0.1:8000/docs

## API Endpoint

POST /predict-demand

Example request:

{
    "food_name": "Biryani",
    "canteen_id": 1,
    "day_of_week": 0,
    "month": 2,
    "day_of_month": 2,
    "is_weekend": 0,
    "lag_1": 180,
    "lag_7": 170,
    "rolling_7": 175
}

Example response:

{
    "food_name": "Biryani",
    "canteen_id": 1,
    "predicted_quantity": 164.18
}

The predicted quantity represents the estimated number of portions
required.

## Integration With CampusFlow Backend

The CampusFlow Spring Boot backend can communicate with this AI
service through the FastAPI endpoint.

Spring Boot
    |
    | HTTP POST
    v
FastAPI Vendor AI
    |
    v
Machine Learning Model
    |
    v
Predicted Food Demand

The Spring Boot application can use the predicted quantity to display
food preparation recommendations to the vendor.

## Important

The current model is trained using sample data.

For production use:

1. Configure the actual Oracle database.
2. Verify token_orders and food_items contain historical data.
3. Train the model using real data.
4. Evaluate the model using real historical records.
5. Replace the prototype model with the newly trained model.
6. Start the FastAPI service.
7. Connect the CampusFlow Spring Boot backend to the API.