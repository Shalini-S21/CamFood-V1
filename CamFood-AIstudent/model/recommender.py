import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity


# ---------------------------------------
# 1. Load food dataset
# ---------------------------------------

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_FILE = BASE_DIR / "data" / "food_items.csv"

df = pd.read_csv(DATA_FILE)


# ---------------------------------------
# 2. Features used for recommendation
# ---------------------------------------

features = [
    "vegetarian",
    "spicy",
    "south_indian",
    "healthy",
    "budget"
]


# ---------------------------------------
# 3. Function to recommend foods
# ---------------------------------------

def recommend_foods(student_preferences, top_n=3):

    # Get food feature vectors
    food_vectors = df[features]

    # Convert student preferences into a vector
    student_vector = [
        student_preferences["vegetarian"],
        student_preferences["spicy"],
        student_preferences["south_indian"],
        student_preferences["healthy"],
        student_preferences["budget"]
    ]

    # Calculate cosine similarity
    similarities = cosine_similarity(
        [student_vector],
        food_vectors
    )

    # Add similarity score to dataframe
    result = df.copy()

    result["similarity"] = similarities[0]

    # Sort from highest similarity to lowest
    result = result.sort_values(
        by="similarity",
        ascending=False
    )

    # Return top recommendations
    return result.head(top_n)[
        ["food", "similarity"]
    ]


# ---------------------------------------
# 4. Test the recommendation system
# ---------------------------------------

if __name__ == "__main__":

    student_preferences = {
        "vegetarian": 1,
        "spicy": 1,
        "south_indian": 1,
        "healthy": 1,
        "budget": 1
    }

    recommendations = recommend_foods(
        student_preferences
    )

    print("\nRecommended Foods:")
    print(recommendations.to_string(index=False))