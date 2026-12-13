from fastapi import FastAPI
from pydantic import BaseModel

from model.recommender import recommend_foods


app = FastAPI(
    title="CampusFlow Food Recommendation API"
)


class StudentPreferences(BaseModel):

    vegetarian: int
    spicy: int
    south_indian: int
    healthy: int
    budget: int


@app.get("/")
def home():

    return {
        "message": "CampusFlow Food Recommendation API is running"
    }


@app.post("/recommend")
def get_recommendations(
    preferences: StudentPreferences
):

    student_preferences = {
        "vegetarian": preferences.vegetarian,
        "spicy": preferences.spicy,
        "south_indian": preferences.south_indian,
        "healthy": preferences.healthy,
        "budget": preferences.budget
    }

    recommendations = recommend_foods(
        student_preferences
    )

    return {
        "recommendations":
            recommendations.to_dict(
                orient="records"
            )
    }