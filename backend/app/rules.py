
def rule_engine(txn):
    score = 0
    findings = []

    if txn["amount"] > 3000:
        score += 0.4
        findings.append(("High Amount", "Amount exceeds 3000", 0.4))

    if txn["chargeback_count_12m"] > 0:
        score += 0.3
        findings.append(("Past Chargeback", "Previous fraud history", 0.3))

    if txn["failed_logins_last_24h"] >= 2:
        score += 0.2
        findings.append(("Account Takeover Risk", "Multiple failed logins", 0.2))

    if txn["country"] in ["Nigeria", "North Korea", "Russia"]:
        score += 0.3
        findings.append(("High-Risk Country", txn["country"], 0.3))

    return score, findings
