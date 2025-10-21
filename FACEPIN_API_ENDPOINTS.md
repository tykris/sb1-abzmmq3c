# Face Pin™ API Endpoints

Minimal API surface for Face Pin system operations.

## Core Endpoints

### 1. Register Face Pin
**POST** `/facepin/register`

Register a new Face Pin for a user.

**Request:**
```json
{
  "user_id": "uuid",
  "face_signature": {...},
  "pin_name": "string",
  "monetization_enabled": boolean
}
```

**Response:**
```json
{
  "facepin_id": "uuid",
  "status": "active",
  "created_at": "timestamp"
}
```

---

### 2. Detect Faces
**POST** `/facepin/detect`

Detect and identify faces in uploaded content.

**Request:**
```json
{
  "content_id": "uuid",
  "content_type": "video" | "image" | "folder",
  "uploader_id": "uuid",
  "media_url": "string"
}
```

**Response:**
```json
{
  "detections": [
    {
      "detection_id": "uuid",
      "detected_user_id": "uuid",
      "confidence_score": 0.95,
      "bounding_box": {...},
      "frame_timestamp": 1234,
      "requires_consent": boolean
    }
  ]
}
```

---

### 3. Request Consent
**POST** `/facepin/consent`

Create consent ticket for detected appearance.

**Request:**
```json
{
  "detection_id": "uuid",
  "user_id": "uuid",
  "content_id": "uuid",
  "scope": "commercial" | "personal" | "editorial" | "brand",
  "role": "creator" | "featured" | "background",
  "locale": "US",
  "royalty_percentage": 10.0
}
```

**Response:**
```json
{
  "consent_ticket_id": "uuid",
  "status": "pending" | "auto_approved" | "manual_review",
  "approval_type": "auto" | "policy-based" | "friend-rule" | "manual",
  "expires_at": "timestamp"
}
```

---

### 4. Get Attribution Graph
**GET** `/attribution/graph?contentId={uuid}`

Retrieve full attribution graph for content showing all FacePin contributors.

**Response:**
```json
{
  "content_id": "uuid",
  "nodes": [
    {
      "facepin_id": "uuid",
      "user_id": "uuid",
      "role": "creator" | "featured" | "background",
      "consent_status": "approved",
      "royalty_percentage": 10.0
    }
  ],
  "edges": [
    {
      "from": "facepin_id",
      "to": "content_id",
      "relationship": "appears_in"
    }
  ],
  "rights_clean": boolean,
  "coverage_percentage": 100.0
}
```

---

### 5. Compile Smart Contract
**POST** `/contracts/compile`

Compile consent tickets into executable smart contract.

**Request:**
```json
{
  "consent_tickets": ["uuid", "uuid"],
  "content_id": "uuid",
  "scope": "commercial",
  "revenue_split": {
    "creator": 50.0,
    "featured": 30.0,
    "background": 20.0
  }
}
```

**Response:**
```json
{
  "contract_id": "uuid",
  "status": "compiled",
  "participants": 5,
  "total_royalty_percentage": 100.0,
  "executable": true
}
```

---

### 6. Execute Payouts
**POST** `/payouts/execute`

Execute payout based on compiled smart contract.

**Request:**
```json
{
  "contract_id": "uuid",
  "total_amount": 1000.00,
  "transaction_type": "sale" | "license" | "brand_deal"
}
```

**Response:**
```json
{
  "transaction_receipts": [
    {
      "facepin_id": "uuid",
      "user_id": "uuid",
      "amount": 500.00,
      "status": "completed",
      "tx_hash": "hash"
    }
  ],
  "total_distributed": 1000.00,
  "executed_at": "timestamp"
}
```

---

### 7. Get LOOP Memory
**GET** `/loop/memory/:id`

Retrieve LOOP memory node with ancestry information.

**Response:**
```json
{
  "memory_id": "uuid",
  "content_id": "uuid",
  "facepin_nodes": [
    {
      "facepin_id": "uuid",
      "role": "creator",
      "consent_status": "approved"
    }
  ],
  "ancestry": {
    "parent_memory_id": "uuid",
    "depth": 3,
    "lineage_path": ["uuid", "uuid", "uuid"]
  },
  "cultural_carry_index": 8.7
}
```

---

### 8. Get Clone Tree
**GET** `/clone-tree/:contentId`

Get full clone tree lineage with FacePin nodes.

**Response:**
```json
{
  "origin_content_id": "uuid",
  "total_clones": 127,
  "tree_depth": 5,
  "nodes": [
    {
      "content_id": "uuid",
      "facepins": [
        {
          "facepin_id": "uuid",
          "user_id": "uuid",
          "inherited_royalties": true,
          "royalty_percentage": 5.0
        }
      ],
      "generation": 2,
      "parent_id": "uuid"
    }
  ],
  "total_unique_facepins": 47,
  "rights_clean_coverage": 94.2
}
```

---

## KPI Tracking Endpoints

### 9. Get Consent Metrics
**GET** `/kpi/consent?timeframe=7d`

Get consent workflow metrics.

**Response:**
```json
{
  "total_requests": 15847,
  "auto_approved": 12438,
  "auto_approval_rate": 78.5,
  "avg_turnaround_seconds": 127,
  "median_turnaround_seconds": 98,
  "by_scope": {
    "commercial": 45,
    "personal": 30,
    "editorial": 15,
    "brand": 10
  }
}
```

---

### 10. Get Rights Coverage
**GET** `/kpi/rights-coverage?timeframe=7d`

Get rights-clean coverage metrics.

**Response:**
```json
{
  "total_content": 8924,
  "rights_clean_count": 8404,
  "coverage_rate": 94.2,
  "brand_eligible": 92.8,
  "pending_consent": 520
}
```

---

### 11. Get Royalty Yields
**GET** `/kpi/royalties?timeframe=30d`

Get royalty performance metrics.

**Response:**
```json
{
  "total_royalties_paid": 308450.00,
  "active_facepins": 12456,
  "avg_per_facepin": 24.50,
  "by_role": {
    "creator": 18.20,
    "featured": 32.40,
    "background": 8.15
  },
  "by_scope": {
    "commercial": 45,
    "brand": 32,
    "editorial": 23
  }
}
```

---

### 12. Get Dispute Metrics
**GET** `/kpi/disputes?timeframe=7d`

Get dispute resolution metrics.

**Response:**
```json
{
  "total_disputes": 127,
  "dispute_rate": 0.8,
  "active_cases": 23,
  "resolved_count": 104,
  "avg_resolution_hours": 4.2,
  "resolution_breakdown": {
    "valid": 67,
    "invalid": 33,
    "escalated": 4
  }
}
```

---

### 13. Get Cultural Carry Index
**GET** `/kpi/cultural-carry?facepinId={uuid}`

Get cultural carry metrics for a FacePin.

**Response:**
```json
{
  "facepin_id": "uuid",
  "cultural_impact_score": 8.7,
  "total_appearances": 1247,
  "clone_count": 127,
  "remix_count": 89,
  "geographic_spread": ["US", "UK", "JP", "BR"],
  "cross_feed_count": 12,
  "trendmap_velocity": 15.3,
  "memory_nodes": 892,
  "time_span_days": 47
}
```

---

## Authentication

All endpoints require authentication via Bearer token:

```
Authorization: Bearer {token}
```

## Rate Limiting

- Standard: 1000 requests/hour
- Detection: 100 requests/hour (computationally expensive)
- Payouts: 10 requests/minute (financial operation)

## Error Responses

```json
{
  "error": {
    "code": "CONSENT_EXPIRED",
    "message": "Consent ticket has expired",
    "details": {...}
  }
}
```

## Common Error Codes

- `FACEPIN_NOT_FOUND` - FacePin does not exist
- `CONSENT_REQUIRED` - User consent needed before operation
- `RIGHTS_NOT_CLEAN` - Content not eligible (missing consents)
- `DETECTION_FAILED` - Face detection service error
- `CONTRACT_COMPILATION_FAILED` - Smart contract error
- `PAYOUT_FAILED` - Payment execution failed
- `DISPUTE_PENDING` - Operation blocked by active dispute
- `INSUFFICIENT_COVERAGE` - Rights coverage below threshold

## Webhooks

Register webhook URLs for real-time notifications:

**Events:**
- `consent.approved`
- `consent.denied`
- `detection.completed`
- `payout.executed`
- `dispute.filed`
- `dispute.resolved`
- `cultural_carry.milestone` (at scores 5, 7, 9)

**Webhook Payload:**
```json
{
  "event": "consent.approved",
  "timestamp": "2024-10-18T16:00:00Z",
  "data": {...}
}
```
