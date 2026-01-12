import shap
import joblib
import pandas as pd

model = joblib.load("app/ml/fraud_model.pkl")

preprocessor = model.named_steps["prep"]
classifier = model.named_steps["clf"]

def explain(txn: dict):
    X = pd.DataFrame([txn])
    X_transformed = preprocessor.transform(X)

    explainer = shap.LinearExplainer(classifier, X_transformed)
    shap_values = explainer.shap_values(X_transformed)

    return shap_values.tolist()
