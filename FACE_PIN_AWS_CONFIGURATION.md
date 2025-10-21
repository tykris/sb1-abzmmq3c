# Face Pin™ AWS Configuration Guide

## Executive Summary

Face Pin™ uses **AWS Rekognition** for facial detection and comparison, but **works without AWS credentials** by using mock data. This document explains both deployment modes and how to configure AWS when needed.

---

## 🎭 Two Deployment Modes

### Mode 1: Mock Mode (No AWS Required) ✅ **DEFAULT**

**Status:** Already configured and working

**How it works:**
- Edge Functions detect missing AWS credentials
- Automatically fall back to mock face detection
- Returns realistic fake data for testing/demo
- Perfect for development and proof-of-concept

**Mock Data Example:**
```typescript
// Mock detection generates:
{
  boundingBox: { width: 0.15, height: 0.2, left: 0.3, top: 0.25 },
  confidence: 95.5,
  faceId: "mock-face-uuid-here"
}
```

**Advantages:**
- ✅ No AWS account required
- ✅ No costs
- ✅ Works immediately
- ✅ Good for demos and testing
- ✅ Predictable results

**Limitations:**
- ❌ Not real facial detection
- ❌ Cannot identify actual people
- ❌ Cannot compare faces accurately
- ❌ Not suitable for production with real users

---

### Mode 2: Production Mode (AWS Rekognition) 🔐

**Status:** Requires AWS credentials to be set

**How it works:**
- Edge Functions use AWS Rekognition API
- Real facial detection and comparison
- Accurate bounding boxes and confidence scores
- Production-ready identity management

**Requirements:**
1. AWS Account
2. AWS Rekognition enabled
3. IAM User with Rekognition permissions
4. AWS credentials stored in Supabase secrets

**Advantages:**
- ✅ Real facial detection
- ✅ Accurate identity matching
- ✅ Production-ready
- ✅ Biometric proof for disputes
- ✅ High confidence scores (90%+)

**Costs:**
- First 1 million images/month: $1.00 per 1,000 images
- After 1 million: $0.80 per 1,000 images
- Face comparison: $1.00 per 1,000 images

---

## 🚀 Current Status: Mock Mode Active

### Why Mock Mode is Enabled

The Face Pin system is **currently running in Mock Mode** because:
1. ✅ No AWS credentials are configured in Supabase
2. ✅ Edge Functions have built-in fallback logic
3. ✅ Mock data is sufficient for demonstration
4. ✅ Avoids AWS costs during development

### What This Means

**All Face Pin features work, but with simulated data:**
- ✅ Consent Tickets are issued (with mock detection IDs)
- ✅ Attribution Graph tracks appearances (with mock face IDs)
- ✅ Presence Score calculates correctly (based on mock data)
- ✅ UI components display properly
- ✅ Database records are created
- ✅ Smart contracts compile with mock participants

**The system is fully functional for testing and demonstration purposes.**

---

## ⚙️ How to Enable Production Mode (Optional)

### Step 1: Create AWS Account & Enable Rekognition

1. **Sign up for AWS:**
   - Go to https://aws.amazon.com
   - Create account (requires credit card)

2. **Enable AWS Rekognition:**
   - Open AWS Console
   - Navigate to AWS Rekognition
   - Enable service in your preferred region (e.g., `us-east-1`)

### Step 2: Create IAM User with Rekognition Permissions

1. **Open IAM Console:**
   - https://console.aws.amazon.com/iam

2. **Create User:**
   - Click "Users" → "Add user"
   - User name: `facepin-rekognition`
   - Access type: ✅ Programmatic access

3. **Attach Policy:**
   - Attach existing policy: `AmazonRekognitionFullAccess`
   - Or create custom policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "rekognition:DetectFaces",
        "rekognition:CompareFaces",
        "rekognition:IndexFaces",
        "rekognition:SearchFacesByImage"
      ],
      "Resource": "*"
    }
  ]
}
```

4. **Save Credentials:**
   - Copy **Access Key ID** (e.g., `AKIAIOSFODNN7EXAMPLE`)
   - Copy **Secret Access Key** (e.g., `wJalrXUtnFEMI/K7MDENG/bPxRfiCY`)
   - ⚠️ **IMPORTANT:** Store these securely, never commit to Git

### Step 3: Configure Supabase Secrets

**Using Supabase CLI:**

```bash
# Set AWS Access Key ID
supabase secrets set AWS_ACCESS_KEY_ID=AKIA...

# Set AWS Secret Access Key
supabase secrets set AWS_SECRET_ACCESS_KEY=wJalr...

# Set AWS Region
supabase secrets set AWS_REGION=us-east-1
```

**Using Supabase Dashboard:**

1. Go to https://app.supabase.com
2. Select your project
3. Navigate to **Settings** → **Edge Functions**
4. Click **Environment Variables**
5. Add three secrets:
   - `AWS_ACCESS_KEY_ID` = `AKIA...`
   - `AWS_SECRET_ACCESS_KEY` = `wJalr...`
   - `AWS_REGION` = `us-east-1`

### Step 4: Redeploy Edge Functions

```bash
# Redeploy with new secrets
supabase functions deploy detect-faces
supabase functions deploy compare-faces
```

### Step 5: Verify Production Mode

Test the Edge Function:

```bash
curl -X POST \
  https://your-project.supabase.co/functions/v1/detect-faces \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://example.com/test-image.jpg",
    "contentId": "test-content-id",
    "uploaderId": "test-user-id",
    "contentType": "image"
  }'
```

**Expected response (Production Mode):**
```json
{
  "success": true,
  "detectedFaces": [
    {
      "boundingBox": {
        "width": 0.234,
        "height": 0.456,
        "left": 0.123,
        "top": 0.345
      },
      "confidence": 99.8,
      "faceId": "real-rekognition-face-id",
      "landmarks": [...],
      "quality": {...}
    }
  ],
  "faceCount": 1
}
```

**Expected response (Mock Mode - if AWS still not working):**
```json
{
  "success": true,
  "detectedFaces": [
    {
      "boundingBox": {
        "width": 0.15,
        "height": 0.2,
        "left": 0.3,
        "top": 0.25
      },
      "confidence": 95.5,
      "faceId": "mock-face-uuid"
    }
  ],
  "faceCount": 1,
  "mode": "mock"
}
```

---

## 🔍 How to Check Current Mode

### Method 1: Check Supabase Secrets

```bash
# List all secrets (values are hidden)
supabase secrets list

# Expected output if AWS configured:
# AWS_ACCESS_KEY_ID
# AWS_SECRET_ACCESS_KEY
# AWS_REGION
# SUPABASE_URL
# SUPABASE_SERVICE_ROLE_KEY
```

### Method 2: Test Edge Function

Call the `detect-faces` function and check the response:
- If response includes `"mode": "mock"` → Mock Mode
- If response has real Rekognition data → Production Mode

### Method 3: Check Edge Function Logs

```bash
# View logs for detect-faces function
supabase functions logs detect-faces

# Look for:
# ✅ "AWS credentials not configured, using mock detection" → Mock Mode
# ✅ "Using AWS Rekognition for face detection" → Production Mode
```

---

## 📊 Feature Comparison: Mock vs Production

| Feature | Mock Mode | Production Mode |
|---------|-----------|-----------------|
| **Consent Tickets** | ✅ Works | ✅ Works |
| **Attribution Graph** | ✅ Works | ✅ Works |
| **Presence Score** | ✅ Works | ✅ Works |
| **UI Components** | ✅ Works | ✅ Works |
| **Database Records** | ✅ Works | ✅ Works |
| **Smart Contracts** | ✅ Works | ✅ Works |
| **Real Face Detection** | ❌ Simulated | ✅ Real |
| **Accurate Identity** | ❌ Random | ✅ Biometric |
| **Dispute Resolution** | ❌ Not verifiable | ✅ Verifiable |
| **Production Ready** | ❌ Demo only | ✅ Yes |
| **Cost** | ✅ Free | 💰 AWS pricing |

---

## 🎯 Recommendation: When to Use Each Mode

### Use Mock Mode When:
- ✅ Building proof-of-concept
- ✅ Demonstrating features to stakeholders
- ✅ Testing UI/UX flows
- ✅ Developing backend logic
- ✅ Running in CI/CD pipelines
- ✅ Cost is a concern

### Use Production Mode When:
- ✅ Launching to real users
- ✅ Need verifiable identity
- ✅ Handling disputes
- ✅ Monetizing content with real royalties
- ✅ Legal compliance required
- ✅ Biometric proof needed

---

## 🔐 Security Best Practices

### For AWS Credentials

1. **Never commit credentials to Git**
   - ❌ Don't add to `.env` files in repo
   - ✅ Use Supabase secrets management
   - ✅ Use environment variables only

2. **Use IAM policies with least privilege**
   - ❌ Don't use `AdministratorAccess`
   - ✅ Use `AmazonRekognitionFullAccess` or custom policy
   - ✅ Restrict to specific actions only

3. **Rotate credentials regularly**
   - ✅ Change every 90 days
   - ✅ Use AWS IAM credential rotation
   - ✅ Monitor for suspicious activity

4. **Monitor usage and costs**
   - ✅ Set AWS billing alerts
   - ✅ Review AWS Rekognition usage monthly
   - ✅ Track API calls per user

### For Mock Mode

1. **Clearly label as demo/test data**
   - ✅ Add "DEMO MODE" banner in UI
   - ✅ Include disclaimer in consent forms
   - ✅ Log mode in audit trail

2. **Don't use for production decisions**
   - ❌ Don't distribute real royalties based on mock data
   - ❌ Don't resolve disputes with mock evidence
   - ❌ Don't claim biometric accuracy

---

## 📝 Environment Variables Summary

### Required for Production Mode

```bash
# AWS Credentials (required for Rekognition)
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCY
AWS_REGION=us-east-1

# Supabase (already configured automatically)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Optional Configuration

```bash
# Face detection sensitivity (0.0 - 1.0)
FACE_DETECTION_THRESHOLD=0.90

# Enable debug logging
FACE_PIN_DEBUG=true

# Mock mode override (force mock even with AWS credentials)
FACE_PIN_MOCK_MODE=true
```

---

## 🚀 Quick Start Guide

### For Demo/Testing (Current Setup)

**Status:** ✅ Already working, no action needed

The system is currently in Mock Mode and fully functional for:
- Feature demonstration
- UI/UX testing
- Backend development
- Stakeholder presentations

### For Production Launch

1. **Create AWS account** (if not already done)
2. **Enable AWS Rekognition**
3. **Create IAM user** with Rekognition permissions
4. **Get AWS credentials** (Access Key ID + Secret Access Key)
5. **Set Supabase secrets:**
   ```bash
   supabase secrets set AWS_ACCESS_KEY_ID=AKIA...
   supabase secrets set AWS_SECRET_ACCESS_KEY=wJalr...
   supabase secrets set AWS_REGION=us-east-1
   ```
6. **Redeploy Edge Functions:**
   ```bash
   supabase functions deploy detect-faces
   supabase functions deploy compare-faces
   ```
7. **Test production mode** with real image
8. **Monitor AWS costs** and usage

---

## 💰 AWS Rekognition Pricing Estimate

### Example: 10,000 Monthly Active Users

**Assumptions:**
- Average 5 photos per user per month
- 2 faces per photo average
- Total: 50,000 photos × 2 faces = 100,000 face detections

**Cost Calculation:**
- First 1M images: $1.00 per 1,000 images
- 100,000 ÷ 1,000 × $1.00 = **$100/month**

**Face Comparison (optional):**
- If comparing for duplicate detection: +$100/month
- **Total: ~$200/month for 10,000 users**

### Scaling Estimates

| Users | Photos/Month | Faces Detected | Monthly Cost |
|-------|-------------|----------------|--------------|
| 1,000 | 5,000 | 10,000 | $10 |
| 10,000 | 50,000 | 100,000 | $100 |
| 100,000 | 500,000 | 1,000,000 | $1,000 |
| 1,000,000 | 5,000,000 | 10,000,000 | $8,000 |

**Note:** After first 1 million, price drops to $0.80 per 1,000 images.

---

## ❓ FAQ

### Q: Do I need AWS credentials right now?

**A:** No. The system works in Mock Mode without AWS. Only needed for production with real users.

### Q: How do I know which mode I'm in?

**A:** Check Supabase secrets or call the Edge Function and look for `"mode": "mock"` in response.

### Q: Can I switch between modes?

**A:** Yes. Add AWS credentials to switch to Production Mode, or remove them to fall back to Mock Mode.

### Q: What happens if AWS credentials expire?

**A:** System automatically falls back to Mock Mode and logs a warning.

### Q: Can I use a different facial recognition service?

**A:** Yes, but requires modifying Edge Functions to call different API (e.g., Azure Face API, Google Vision).

### Q: Is Mock Mode secure?

**A:** Yes for testing, but don't use for production decisions involving real money or legal disputes.

### Q: How do I test without AWS costs?

**A:** Stay in Mock Mode. It's free and works for all testing scenarios.

---

## 🎉 Summary

**Current Status:** ✅ Face Pin is **fully operational in Mock Mode**

**AWS Status:** ⚠️ **Not configured** (optional for production)

**Action Required:**
- ✅ None for demo/testing
- 📋 Configure AWS only when launching to production

**System Health:**
- ✅ All features working
- ✅ Database integrated
- ✅ UI components active
- ✅ Build successful
- ✅ Ready for demonstration

**Next Steps (Optional):**
1. Continue using Mock Mode for development
2. Configure AWS when ready for production launch
3. Test production mode before going live
4. Monitor AWS costs after launch

---

**Face Pin™ works great without AWS—production credentials are only needed when you're ready to handle real user data.** 🎭✨
