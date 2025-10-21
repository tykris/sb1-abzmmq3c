# Wallet Invoice Implementation Status

## Current State

### ✅ Backend: Fully Implemented & Production Ready

**Database Tables:**
- ✅ `invoices` table (minimal spec with text IDs: "inv_xxx")
- ✅ `payouts` table (created on payment: "po_xxx")
- ✅ `user_kyc_status` (KYC tiers)
- ✅ `invoice_fraud_checks` (risk scoring)
- ✅ `payout_destinations_verified` (crypto/bank allowlist)
- ✅ `invoice_audit_log` (complete audit trail)
- ✅ `loop_invoice_patterns` (AI suggestions)
- ✅ `invoice_fx_rates` (currency conversion)
- ✅ `payout_split_acceptances` (timeout tracking)
- ✅ `invoice_partial_payments` (partial payment history)

**Edge Functions (8 deployed):**
1. ✅ `POST /create-invoice` - Create invoice with splits
2. ✅ `POST /send-invoice/{id}` - Send to payer
3. ✅ `GET /get-invoice/{id}` - Retrieve details
4. ✅ `POST /payment-webhook` - Process payment & distribute
5. ✅ `POST /accept-split/{payout_id}/{party_id}` - Accept/decline splits
6. ✅ `POST /cancel-invoice/{id}` - Cancel unpaid invoice
7. ✅ `POST /remind-invoice/{id}` - Send reminder
8. ✅ `GET /invoice-suggestions` - Loop Memory AI suggestions

**Platform Share Logic:**
- ✅ Reimbursement: 0% platform share (fee-clean)
- ✅ Earnings: 20% platform share
- ✅ Network fees: 1.5% + $0.30

---

## Frontend Integration Status

### Current Wallet Implementation

**File:** `src/pages/WalletPageIntegrated.tsx`

**Current System:** Uses the OLD `remote_invoices` system
- ✅ Has `RemoteInvoiceModal` component (lines 46, 65, 886)
- ✅ Loads sent/received invoices (lines 54-55, 91-92, 100-101)
- ✅ Uses `RemoteInvoiceService` (line 34)
- ❌ Not yet connected to new minimal invoice API

**Legacy Tables:**
- `remote_invoices` (complex schema, pre-existing)
- `remote_invoice_splits` (separate splits table)
- `remote_invoice_payments` (payment tracking)
- `remote_invoice_notifications` (notification system)

---

## Two Parallel Systems

### System 1: Legacy Remote Invoices (Currently in Wallet)

**Tables:** `remote_invoices`, `remote_invoice_splits`, etc.
**Service:** `RemoteInvoiceService`
**Component:** `RemoteInvoiceModal`
**Status:** ✅ Currently active in Wallet UI

**Features:**
- Full invoice creation with splits
- Delivery methods (DM, SMS, email, link)
- Payment link generation
- Status tracking
- Notification system

### System 2: New Minimal Invoice API (Ready to Use)

**Tables:** `invoices`, `payouts`
**Edge Functions:** 8 deployed functions
**Service:** ❌ Not yet created (needs `InvoiceService`)
**Component:** ❌ Not yet created (needs `InvoiceModal`)
**Status:** ✅ Backend ready, ❌ Frontend not integrated

**Advantages:**
- Minimal data model (exact spec)
- Platform share logic (0% / 20%)
- Loop Memory AI suggestions
- Risk & compliance features
- Edge case handling
- Better performance

---

## Integration Options

### Option A: Replace Legacy System

**Steps:**
1. Create new `InvoiceService` (wraps Edge Functions)
2. Create new `InvoiceModal` component
3. Update `WalletPageIntegrated.tsx` to use new system
4. Migrate existing invoices (optional)

**Pros:**
- Clean implementation
- Uses new minimal API
- Access to all new features

**Cons:**
- Requires migration if old invoices exist
- More work upfront

### Option B: Add Alongside Legacy

**Steps:**
1. Create new `InvoiceService`
2. Create new `InvoiceModal`
3. Add "New Invoice" vs "Legacy Invoice" option
4. Keep both systems running

**Pros:**
- No migration needed
- Backward compatible
- Gradual transition

**Cons:**
- Two systems to maintain
- User confusion

### Option C: Recommended - Hybrid Approach

**Steps:**
1. Create `InvoiceService` that wraps our Edge Functions
2. Create `SendInvoiceButton` component for quick access
3. Add to Wallet page as primary action
4. Keep legacy system for viewing old invoices
5. Use new system for all new invoices

**Pros:**
- Best of both worlds
- Clean migration path
- Users can still view old invoices

**Cons:**
- Slight complexity during transition

---

## What Needs to Be Built (Frontend)

### 1. InvoiceService (TypeScript)

```typescript
// src/services/invoiceService.ts

export class InvoiceService {
  static async createInvoice(data: {
    amount: number;
    payer: string;
    type: 'reimbursement' | 'earnings';
    memo: string;
    due: string;
    split_map?: Array<{party_id: string; pct: number}>;
    auto_release?: boolean;
    metadata?: any;
  }) {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-invoice`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      }
    );
    return response.json();
  }

  static async sendInvoice(invoiceId: string) {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-invoice/${invoiceId}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        }
      }
    );
    return response.json();
  }

  static async getInvoice(invoiceId: string) {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-invoice/${invoiceId}`,
      {
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        }
      }
    );
    return response.json();
  }

  static async getSuggestions(amount: number, payer: string, source: string) {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/invoice-suggestions?` +
      `amount=${amount}&payer=${payer}&source=${source}`,
      {
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        }
      }
    );
    return response.json();
  }

  static async getUserInvoices(userId: string) {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .eq('origin_user_id', userId)
      .order('created_at', { ascending: false });

    return data || [];
  }
}
```

### 2. InvoiceModal Component

```typescript
// src/components/InvoiceModal.tsx

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceType?: 'wallet' | 'checkout';
  prefilledAmount?: number;
  prefilledPayer?: string;
  cartId?: string;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({
  isOpen,
  onClose,
  sourceType = 'wallet',
  prefilledAmount,
  prefilledPayer,
  cartId,
}) => {
  // State for form fields
  const [amount, setAmount] = useState(prefilledAmount || '');
  const [payer, setPayer] = useState(prefilledPayer || '');
  const [type, setType] = useState<'reimbursement' | 'earnings'>('reimbursement');
  const [memo, setMemo] = useState('');
  const [due, setDue] = useState('3d');
  const [suggestions, setSuggestions] = useState<any>(null);

  // Load suggestions when amount/payer changes
  useEffect(() => {
    if (amount && payer) {
      InvoiceService.getSuggestions(
        parseFloat(amount),
        payer,
        sourceType
      ).then(res => setSuggestions(res.suggestions));
    }
  }, [amount, payer, sourceType]);

  const handleSubmit = async () => {
    // Create invoice
    const { invoice } = await InvoiceService.createInvoice({
      amount: parseFloat(amount),
      payer,
      type,
      memo,
      due,
      metadata: {
        source: sourceType,
        cart_id: cartId
      }
    });

    // Send invoice
    await InvoiceService.sendInvoice(invoice.id);

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Form UI */}
      <input value={amount} onChange={e => setAmount(e.target.value)} />
      <input value={payer} onChange={e => setPayer(e.target.value)} />

      {/* Type toggle */}
      <div>
        <button onClick={() => setType('reimbursement')}>
          Reimbursement (0% fee)
        </button>
        <button onClick={() => setType('earnings')}>
          Earnings (20% platform share)
        </button>
      </div>

      {/* Show anomaly warnings */}
      {suggestions?.anomalies?.map(anomaly => (
        <Alert key={anomaly.type}>{anomaly.message}</Alert>
      ))}

      <button onClick={handleSubmit}>Send Invoice</button>
    </Modal>
  );
};
```

### 3. Update WalletPageIntegrated.tsx

```typescript
// Add to imports
import { InvoiceService } from '../services/invoiceService';
import { InvoiceModal } from '../components/InvoiceModal';

// Add state
const [invoices, setInvoices] = useState<any[]>([]);
const [showNewInvoiceModal, setShowNewInvoiceModal] = useState(false);

// Load invoices
useEffect(() => {
  InvoiceService.getUserInvoices(userId).then(setInvoices);
}, []);

// Add button in UI
<Button onClick={() => setShowNewInvoiceModal(true)}>
  <Send className="w-4 h-4" />
  Send Invoice
</Button>

// Add modal
<InvoiceModal
  isOpen={showNewInvoiceModal}
  onClose={() => setShowNewInvoiceModal(false)}
  sourceType="wallet"
/>
```

---

## Summary

**Backend:** ✅ 100% Complete
- Database schema deployed
- 8 Edge Functions deployed
- Platform share logic working
- Risk & compliance features ready
- Loop Memory AI ready
- Edge cases handled

**Frontend:** ❌ Not Yet Integrated
- Wallet uses legacy `remote_invoices` system
- New `invoices` API not connected to UI
- Need to create `InvoiceService` + `InvoiceModal`
- Need to add "Send Invoice" button to Wallet

**Recommended Next Steps:**
1. Create `InvoiceService` (30 min)
2. Create `InvoiceModal` component (2 hours)
3. Add to Wallet page (30 min)
4. Test integration (1 hour)
5. Deploy to production

**Total Estimated Time:** 4 hours

**The new invoice system is production-ready on the backend and waiting for frontend integration.**
