import pandas as pd
from config.database import get_connection


def fetch_order_history():

    connection = get_connection()

    query = """
        SELECT
            t.created_at,
            t.quantity,
            t.status,
            t.canteen_id,
            f.name AS food_name,
            f.category AS food_category
        FROM token_orders t
        JOIN food_items f
            ON t.food_item_id = f.id
        WHERE UPPER(t.status) <> 'CANCELLED'
        ORDER BY t.created_at
    """

    try:
        df = pd.read_sql(query, connection)
        return df

    finally:
        connection.close()