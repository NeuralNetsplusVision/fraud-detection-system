
import pandas as pd
import joblib
from app.services.rules import rule_engine
from app.services.shap_explain import explain

model = joblib.load("app/ml/fraud_model.pkl")

def score_transaction(txn: dict):
    # 1️⃣ Rules
    rule_score, findings = rule_engine(txn)

    # 2️⃣ ML probability (PIPELINE-AWARE)
    ml_prob = model.predict_proba(pd.DataFrame([txn]))[0][1]

    # 3️⃣ SHAP explanation
    shap_values = explain(txn)

    # 4️⃣ Hybrid score
    total_score = round(0.6 * ml_prob + 0.4 * rule_score, 3)

    decision = (
        "BLOCK" if total_score > 0.7 else
        "REVIEW" if total_score > 0.4 else
        "APPROVE"
    )

    return {
        "score": total_score,
        "decision": decision,
        "ml_probability": round(ml_prob, 3),
        "rule_findings": findings,
        "shap_values": shap_values
    }
