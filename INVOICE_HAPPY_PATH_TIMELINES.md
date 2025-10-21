# Invoice System - One-Glance Happy Path Timelines

## Overview
Two primary invoice flows: **Wallet** (general invoicing) and **Checkout → Clique+** (friend reimbursement/splits).

---

## Scenario A: Wallet Flow

**Standard invoicing from Wallet interface**

```
┌─────────────────────────────────────────────────────────────────────┐
│                         WALLET INVOICE FLOW                          │
└─────────────────────────────────────────────────────────────────────┘

Step 1: CREATE INVOICE
├─ User opens Wallet → "Send Invoice"
├─ Fills: Amount, Payer (@handle/email), Memo, Due Date
├─ Selects Type: "Reimbursement" OR "Earnings"
├─ Optional: Add splits for collaborators
└─ Status: draft → Database: invoices table created

Step 2: SEND INVOICE
├─ User taps "Send"
├─ POST /send-invoice/{id}
├─ Generates payment token
├─ Creates payment link
├─ Delivers to payer (DM/SMS/Email)
└─ Status: draft → sent

Step 3: PAYER PAYS
├─ Payer opens link
├─ Views invoice details
├─ Selects payment method (Card/Bank/Wallet/Apple Pay)
├─ Completes payment
└─ Payment processor sends webhook

Step 4: WEBHOOK PROCESSING
├─ POST /payment-webhook
├─ Verify payment success
├─ Status: sent → paid
├─ Calculate platform share:
│   ├─ Reimbursement: 0% platform share
│   └─ Earnings: 20% platform share
├─ Calculate network fees: 1.5% + $0.30
├─ Create payout record
└─ Determine release path:
    ├─ auto_release: true → Status: paid → released → settled
    └─ auto_release: false → Status: paid → escrow (wait for acceptance)

Step 5: SPLIT & RELEASE
├─ If splits exist:
│   ├─ Split map defines percentages
│   ├─ Each party receives notification
│   └─ Funds distributed proportionally
├─ If auto_release = true:
│   ├─ Funds released immediately
│   └─ Status: settled
└─ If auto_release = false:
    ├─ Hold in escrow
    ├─ Wait for split acceptances (14-day deadline)
    └─ Release accepted shares, revert timeouts

Step 6: SETTLED
└─ Funds in recipient wallets, invoice complete
```

**Timeline:**
- **Instant (< 1 min)**: Create → Send
- **Variable (mins to days)**: Payer reviews and pays
- **Instant (< 5 sec)**: Webhook → Split → Release → Settled

---

## Scenario B: Checkout → Clique+ Flow

**Friend reimbursement from shopping checkout**

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CHECKOUT → CLIQUE+ FLOW                           │
└─────────────────────────────────────────────────────────────────────┘

Context:
├─ User completes shopping checkout
├─ Cart total: $320 (3 items)
├─ User wants friend to pay
└─ Scenario: "Send to Friend" button

Step 1: CLICK "SEND TO FRIEND"
├─ Checkout complete → Invoice modal appears
├─ Pre-filled from checkout:
│   ├─ Amount: $320 (cart total)
│   ├─ Metadata: {source: "checkout", cart_id: "cart_9"}
│   ├─ Memo: Auto-generated from items
│   └─ Type: "Reimbursement" (auto-detected from context)
├─ User selects friend: @friend (from Clique)
├─ Optional: Toggle to "Earnings" if needed
└─ Tap "Send"

Step 2: FRIEND PAYS
├─ @friend receives notification
├─ Opens payment link
├─ Sees:
│   ├─ Item breakdown (Tokyo fits, etc.)
│   ├─ Total: $320
│   └─ "Pay via Apple Pay / Card / Wallet"
├─ Completes payment
└─ Payment processor webhook fires

Step 3: WEBHOOK → REIMBURSEMENT PATH
├─ POST /payment-webhook
├─ Invoice marked: Paid
├─ Platform share calculation:
│   └─ Type = "reimbursement" → 0% platform share ✓
├─ Network fees only: 1.5% + $0.30 = $5.10
├─ Net to origin: $320 - $5.10 = $314.90
├─ Create payout:
│   ├─ amount_gross: $320
│   ├─ platform_share: $0 (reimbursement = fee-clean)
│   ├─ network_fees: $5.10
│   ├─ amount_net: $314.90
│   └─ split_map: [{"party_id": "origin_user", "pct": 100}]
└─ Status: paid → released → settled (instant)

Step 3 (ALTERNATE): TOGGLED TO EARNINGS
├─ If user toggled "Earnings" before sending:
├─ Platform share calculation:
│   └─ Type = "earnings" → 20% platform share ✓
├─ Fees:
│   ├─ Platform share: $320 × 20% = $64
│   ├─ Network fees: $320 × 1.5% + $0.30 = $5.10
│   └─ Net: $320 - $64 - $5.10 = $250.90
├─ If splits configured:
│   ├─ Distribute $250.90 per split_map
│   └─ Each party receives their share
└─ Status: paid → released → settled

Step 4: SETTLED
└─ Origin user (or split parties) receive funds in Wallet
```

**Timeline:**
- **Instant (< 1 min)**: Checkout → Send to Friend
- **Variable (mins to days)**: Friend reviews and pays
- **Instant (< 5 sec)**: Webhook → Net to Origin → Settled

---

## Key Differences: Reimbursement vs Earnings

| Attribute | Reimbursement | Earnings |
|-----------|---------------|----------|
| **Platform Share** | 0% | 20% |
| **Use Case** | Friends covering purchases | Content monetization |
| **Chargeback Reserve** | None | 10% held 90 days |
| **KYC Required** | Low (Tier 0 OK for sending) | Yes (Tier 1+ for withdrawal) |
| **Auto-Detect** | From checkout context | Manual toggle or content context |
| **Net Calculation** | Amount - Network Fees | Amount - Platform Share - Network Fees |

---

## Platform Share Fixed Rule

**20% for Earnings (Always)**
- Content sales
- Licensing fees
- Collaboration earnings
- Brand partnerships
- Any revenue-generating transaction

**0% for Reimbursements (Always)**
- Friend-to-friend payments
- Checkout splits
- Group purchases
- Event tickets
- Shared costs

This preserves the "fee-clean" experience for friends covering purchases across town while maintaining revenue on earnings.

---

## Integration Points

### From Wallet
```typescript
// User creates invoice manually
POST /create-invoice
{
  "amount": 320,
  "payer": "@friend",
  "memo": "Tokyo fits",
  "type": "reimbursement", // or "earnings"
  "due": "3d",
  "auto_release": true
}
```

### From Checkout
```typescript
// Auto-triggered after checkout
POST /create-invoice
{
  "amount": cart.total,
  "payer": selectedFriend.handle,
  "memo": generateMemoFromCart(cart.items),
  "type": "reimbursement", // auto-detected
  "metadata": {
    "source": "checkout",
    "cart_id": cart.id
  },
  "auto_release": true
}
```

### Loop Memory Auto-Suggest
```typescript
// Before invoice creation
GET /invoice-suggestions?amount=320&payer=@friend&source=checkout
// Returns: typical_memo, suggested_type, anomaly_check
```

---

## Status Flow Diagram

```
draft → sent → paid → released/escrow → settled
  ↓       ↓      ↓          ↓              ↓
Create  Send  Webhook  Auto/Manual    Complete
                         Release
```

**Cancelled State:**
```
draft/sent → cancelled (can cancel before paid)
```

**Expired State:**
```
sent → expired (if past due_at and unpaid)
     → resend option available
```

---

## Edge Cases Handled

1. **Partial Payment**: Track cumulative, hold until full or release proportionally
2. **Split Timeout**: 14-day deadline, auto-revert unaccepted shares
3. **Invoice Expiry**: Auto-cancel overdue, offer resend
4. **Currency Mismatch**: Show FX preview, settle in sender currency
5. **Fraud Detection**: Risk scoring, auto-hold high-risk, require review

---

## Production Checklist

- ✅ Database schema (invoices, payouts)
- ✅ 8 Edge Functions deployed
- ✅ Platform share logic (0% / 20%)
- ✅ Network fees calculation
- ✅ Split distribution
- ✅ Auto-release / Escrow paths
- ✅ Webhook processing
- ✅ Risk & compliance
- ✅ Loop Memory AI
- ✅ Edge case handling

**The invoice system is production-ready and slots cleanly into Wallet & Checkout flows.**
