
from fastapi import FastAPI, UploadFile, WebSocket, Depends
from fastapi.websockets import WebSocketDisconnect
import pandas as pd

# --------------------
# Import auth
# --------------------
from app.auth import get_current_user, verify_token

# --------------------
# Import routers & services
# --------------------
from app.api.routes import router
from app.services.scoring import score_transaction
from app.services.audit import log, fetch_logs

# --------------------
# App init
# --------------------
app = FastAPI(title="Fraud Detection System")

# --------------------
# Include API routes
# --------------------
app.include_router(router)

# --------------------
# WebSocket clients store
# --------------------
clients: list[WebSocket] = []

# =========================================================
# WebSocket endpoint (JWT + ROLE protected)
# =========================================================
@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):
    token = ws.query_params.get("token")

    # 🔐 Verify JWT
    user = verify_token(token)
    if not user:
        await ws.close(code=1008)  # Policy violation
        return

    # 🔑 Attach user (incl. role) to socket
    ws.user = user

    await ws.accept()
    clients.append(ws)

    try:
        while True:
            await ws.receive_text()  # keep connection alive
    except WebSocketDisconnect:
        if ws in clients:
            clients.remove(ws)

# =========================================================
# Broadcast helper (ROLE-BASED FILTERING)
# =========================================================
async def broadcast_decision(txn_id: str, score: float, decision: str):
    for ws in clients.copy():
        try:
            role = ws.user.get("role", "ANALYST")

            # 🔐 Analysts should NOT see ALLOW decisions
            if role == "ANALYST" and decision == "ALLOW":
                continue

            await ws.send_json({
                "txn_id": txn_id,
                "score": score,
                "decision": decision
            })

        except Exception:
            if ws in clients:
                clients.remove(ws)

# =========================================================
# REST: Score single transaction (JWT protected)
# =========================================================
@app.post("/transaction")
async def score_txn(
    txn: dict,
    user=Depends(get_current_user)
):
    score, decision, findings = score_transaction(txn)

    # 📝 Audit log
    log(
        txn_id=txn["txn_id"],
        score=score,
        decision=decision,
        findings=findings,
        user=user["username"]
    )

    # 🔔 Broadcast to live dashboard
    await broadcast_decision(txn["txn_id"], score, decision)

    return {
        "processed_by": user["username"],
        "role": user["role"],
        "txn_id": txn["txn_id"],
        "score": score,
        "decision": decision,
        "findings": findings
    }

# =========================================================
# REST: Batch scoring (JWT protected)
# =========================================================
@app.post("/batch")
def batch_score(
    file: UploadFile,
    user=Depends(get_current_user)
):
    df = pd.read_csv(file.file)
    results = []

    for _, row in df.iterrows():
        txn = row.to_dict()
        score, decision, findings = score_transaction(txn)

        log(
            txn_id=txn.get("txn_id"),
            score=score,
            decision=decision,
            findings=findings,
            user=user["username"]
        )

        results.append({
            **txn,
            "score": score,
            "decision": decision
        })

    return {
        "processed_by": user["username"],
        "role": user["role"],
        "count": len(results),
        "results": results
    }

# =========================================================
# REST: Audit logs (JWT protected)
# =========================================================
@app.get("/audit")
def audit_logs(user=Depends(get_current_user)):
    return {
        "requested_by": user["username"],
        "role": user["role"],
        "logs": fetch_logs()
    }
