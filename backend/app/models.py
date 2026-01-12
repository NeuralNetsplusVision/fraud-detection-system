import pandas as pd
import joblib
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

df = pd.read_csv("fraud.csv")

X = df.drop(columns=["is_fraud"])
y = df["is_fraud"]

num_features = [
    "amount",
    "customer_age_days",
    "chargeback_count_12m",
    "failed_logins_last_24h",
    "merchant_id_len",
    "device_id_len"
]

cat_features = ["country", "card_present"]

preprocessor = ColumnTransformer(
    transformers=[
        ("num", "passthrough", num_features),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_features)
    ]
)

model = Pipeline([
    ("prep", preprocessor),
    ("clf", LogisticRegression(max_iter=1000))
])

model.fit(X, y)
joblib.dump(model, "fraud_model.pkl")

print("✅ Fraud model trained & saved")
