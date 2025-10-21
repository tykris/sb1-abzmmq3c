# Invoice System - Integration Guide

## Quick Start: Adding Invoices to Your Features

### Scenario A: Wallet Integration

**Location:** Wallet Page → "Send Invoice" button

```typescript
// src/pages/WalletPage.tsx or src/components/WalletInvoiceModal.tsx

import { supabase } from '@/lib/supabase';

async function sendInvoiceFromWallet() {
  // Step 1: Create invoice
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-invoice`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: 320.00,
        memo: "Tokyo fits",
        payer: "@friend", // or email/phone
        due: "3d", // or "today", "7d", or ISO date
        type: "reimbursement", // or "earnings"
        auto_release: true,
        payment_methods: ["card", "wallet", "applepay"],
        metadata: { source: "wallet" }
      })
    }
  );

  const { invoice } = await response.json();

  // Step 2: Send invoice
  const sendResponse = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-invoice/${invoice.id}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      }
    }
  );

  const { payment_link } = await sendResponse.json();

  // Step 3: Notify payer (handled by system)
  console.log('Invoice sent! Payment link:', payment_link);
}
```

---

### Scenario B: Checkout → Clique+ Integration

**Location:** Checkout completion → "Send to Friend" button

```typescript
// src/pages/CheckoutSuccessPage.tsx or src/components/SendToFriendModal.tsx

import { supabase } from '@/lib/supabase';

async function sendInvoiceFromCheckout(cart: Cart, selectedFriend: User) {
  // Get Loop Memory suggestions first
  const suggestionsResponse = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/invoice-suggestions?` +
    `amount=${cart.total}&payer=${selectedFriend.handle}&source=checkout`,
    {
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      }
    }
  );

  const { suggestions } = await suggestionsResponse.json();

  // Show anomaly warnings if any
  if (suggestions.anomalies.length > 0) {
    // Display warning: "This amount is 3.5x your usual. Double-check?"
  }

  // Auto-generate memo from cart items
  const memo = cart.items.map(item => item.name).join(', ');

  // Create invoice (auto-detected as reimbursement from checkout)
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-invoice`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: cart.total,
        memo: memo,
        payer: selectedFriend.handle,
        due: "3d",
        type: suggestions.auto_detect.type || "reimbursement", // Auto-detected!
        auto_release: true,
        payment_methods: ["card", "wallet", "applepay"],
        metadata: {
          source: "checkout",
          cart_id: cart.id,
          items: cart.items.map(i => ({ id: i.id, name: i.name, price: i.price }))
        }
      })
    }
  );

  const { invoice } = await response.json();

  // Send immediately
  await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-invoice/${invoice.id}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      }
    }
  );

  console.log('Invoice sent to', selectedFriend.handle);
}
```

---

### Toggle: Reimbursement ↔ Earnings

```typescript
// Allow user to toggle before sending
function InvoiceTypeToggle({ value, onChange }: { value: string, onChange: (v: string) => void }) {
  return (
    <div className="flex gap-4">
      <button
        onClick={() => onChange('reimbursement')}
        className={value === 'reimbursement' ? 'active' : ''}
      >
        Reimbursement (0% fee)
      </button>
      <button
        onClick={() => onChange('earnings')}
        className={value === 'earnings' ? 'active' : ''}
      >
        Earnings (20% platform share)
      </button>
    </div>
  );
}
```

---

### Handling Splits (Clique+ Collaboration)

```typescript
// Split invoice among multiple people
async function createSplitInvoice(amount: number, collaborators: User[]) {
  // Define split map (percentages must sum to 100)
  const splitMap = [
    { party_id: "user_123", pct: 50, role: "creator" },
    { party_id: "user_456", pct: 30, role: "photographer" },
    { party_id: "user_789", pct: 20, role: "stylist" }
  ];

  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-invoice`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amount,
        payer: "@brand",
        type: "earnings", // Collaboration = earnings
        split_map: splitMap,
        split_embedded: true,
        auto_release: false, // Hold for acceptance
        memo: "Collaboration project",
        due: "7d"
      })
    }
  );

  const { invoice } = await response.json();

  // Each collaborator gets notification to accept their split
  // After payment, funds held in escrow until all accept (14-day deadline)
}
```

---

### Listening for Invoice Status Updates

```typescript
// Real-time subscription to invoice status
function useInvoiceStatus(invoiceId: string) {
  const [status, setStatus] = useState<string>('sent');

  useEffect(() => {
    const channel = supabase
      .channel(`invoice:${invoiceId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'invoices',
          filter: `id=eq.${invoiceId}`
        },
        (payload) => {
          setStatus(payload.new.status);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [invoiceId]);

  return status;
}

// Usage in component
function InvoiceStatusBadge({ invoiceId }: { invoiceId: string }) {
  const status = useInvoiceStatus(invoiceId);

  const statusConfig = {
    draft: { label: 'Draft', color: 'gray' },
    sent: { label: 'Sent', color: 'blue' },
    paid: { label: 'Paid', color: 'green' },
    released: { label: 'Released', color: 'emerald' },
    settled: { label: 'Settled', color: 'green' },
    escrow: { label: 'In Escrow', color: 'yellow' },
    cancelled: { label: 'Cancelled', color: 'red' },
  };

  const config = statusConfig[status] || statusConfig.draft;

  return (
    <span className={`badge badge-${config.color}`}>
      {config.label}
    </span>
  );
}
```

---

### Viewing Invoice Details

```typescript
// Fetch invoice with payout details
async function getInvoiceDetails(invoiceId: string) {
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-invoice/${invoiceId}`,
    {
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      }
    }
  );

  const { invoice, payout } = await response.json();

  return {
    invoice: {
      id: invoice.id,
      amount: invoice.amount,
      type: invoice.type,
      status: invoice.status,
      payer_contact: invoice.payer_contact,
      due_at: invoice.due_at,
    },
    payout: payout ? {
      amount_gross: payout.amount_gross,
      platform_share: payout.platform_share, // 0% or 20%
      network_fees: payout.network_fees,
      amount_net: payout.amount_net,
      status: payout.status,
    } : null
  };
}
```

---

### Accepting Split (Collaborator View)

```typescript
// Collaborator accepts their split
async function acceptSplit(payoutId: string, partyId: string) {
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/accept-split/${payoutId}/${partyId}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'accept' // or 'decline'
      })
    }
  );

  const { message } = await response.json();
  console.log(message); // "Split accepted and funds released"
}
```

---

### UI Components Needed

1. **InvoiceCreateModal** - Create invoice form
2. **InvoiceDetailView** - Show invoice details with timeline
3. **SendToFriendButton** - Checkout integration button
4. **InvoiceTypeToggle** - Reimbursement/Earnings toggle
5. **SplitAcceptanceCard** - Collaborator acceptance UI
6. **InvoiceListItem** - Show invoice in list with status badge
7. **PaymentLinkView** - Payer's view of invoice (public page)

---

### Access Points in App

**From Wallet:**
- Wallet Page → "Send Invoice" button
- Wallet → "Invoices" tab → "Create New"

**From Checkout:**
- Checkout Success → "Send to Friend" button
- Cart → "Split with Friends" (during checkout)

**From Profile:**
- Profile → "Earnings" → View all invoices
- Profile → "Payment Requests" → Pending invoices

**From Clique:**
- Clique Collaboration → "Request Payment"
- Clique Project → "Split Earnings"

**From Main Menu:**
- Main Menu → "Wallet" → "Invoices"
- Main Menu → Search → "Invoice" → Create/View

---

## Platform Share Summary

| Type | Platform Share | Network Fees | Use Case |
|------|----------------|--------------|----------|
| **Reimbursement** | **0%** | 1.5% + $0.30 | Friends, Checkout splits |
| **Earnings** | **20%** | 1.5% + $0.30 | Content, Licensing, Collaborations |

**Example Calculations:**

**Reimbursement ($320):**
```
Gross:           $320.00
Platform Share:    $0.00  ← Fee-clean!
Network Fees:      $5.10
Net to Origin:   $314.90
```

**Earnings ($320):**
```
Gross:           $320.00
Platform Share:   $64.00  ← 20%
Network Fees:      $5.10
Net to Origin:   $250.90
```

---

## Testing Locally

```bash
# Start Supabase locally (if using local dev)
supabase start

# Test invoice creation
curl -X POST http://localhost:54321/functions/v1/create-invoice \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "payer": "test@example.com",
    "type": "reimbursement",
    "memo": "Test invoice",
    "due": "today"
  }'

# Simulate webhook (after payment)
curl -X POST http://localhost:54321/functions/v1/payment-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "invoice_id": "inv_xxx",
    "status": "success"
  }'
```

---

## Production Deployment

All Edge Functions are already deployed:
- ✅ `/create-invoice`
- ✅ `/send-invoice/{id}`
- ✅ `/get-invoice/{id}`
- ✅ `/payment-webhook`
- ✅ `/accept-split/{payout_id}/{party_id}`
- ✅ `/cancel-invoice/{id}`
- ✅ `/remind-invoice/{id}`
- ✅ `/invoice-suggestions`

Database migrations are applied and RLS policies are active.

**Ready for integration into Wallet and Checkout flows.**
