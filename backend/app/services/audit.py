
from datetime import datetime
from app.db import SessionLocal
from app.models import AuditLog

AUDIT_LOG = []

def log(txn_id, score, decision, findings):
    AUDIT_LOG.append({
        "txn_id": txn_id,
        "score": score,
        "decision": decision,
        "findings": findings,
        "time": datetime.utcnow()
    })

def fetch_logs():
    return AUDIT_LOG

def log(txn_id, score, decision, findings):
    db = SessionLocal()
    db.add(AuditLog(
        txn_id=txn_id,
        score=score,
        decision=decision,
        reasons=",".join(findings)
    ))
    db.commit()
    db.close()
