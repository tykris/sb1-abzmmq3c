# Face Pin AI Integration - Production Setup

## Overview

Face Pin uses AWS Rekognition for production-grade facial recognition. The system works in two modes:

1. **Production Mode** (AWS Rekognition) - Real AI-powered face detection and matching
2. **Development Mode** (Mock) - Simulated detection for testing without AWS credentials

## Architecture

### Edge Functions (Supabase)

Two serverless functions handle AI processing:

1. **`detect-faces`** - Detects all faces in uploaded content
   - Location: `supabase/functions/detect-faces/index.ts`
   - Uses: AWS Rekognition DetectFaces API
   - Returns: Bounding boxes, confidence scores

2. **`compare-faces`** - Matches detected faces with registered Face Pins
   - Location: `supabase/functions/compare-faces/index.ts`
   - Uses: AWS Rekognition CompareFaces API
   - Returns: Similarity scores, matched users

### Client Service

**`faceDetectionService.ts`** - Frontend interface to Edge Functions
- Handles API calls to Edge Functions
- Processes results and updates database
- Provides status checking

## AWS Rekognition Setup

### Prerequisites

1. AWS Account with billing enabled
2. IAM user with Rekognition permissions
3. Access credentials (Access Key ID + Secret Access Key)

### Step 1: Create IAM User

```bash
# AWS Console → IAM → Users → Create User
User name: fineposey-rekognition
Permissions: AmazonRekognitionFullAccess
```

### Step 2: Create Access Keys

```bash
# User → Security credentials → Create access key
# Choose: Application running outside AWS
# Save both:
# - Access Key ID (e.g., AKIAIOSFODNN7EXAMPLE)
# - Secret Access Key (e.g., wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY)
```

### Step 3: Configure Supabase Secrets

```bash
# Using Supabase CLI
supabase secrets set AWS_ACCESS_KEY_ID=your_access_key_id
supabase secrets set AWS_SECRET_ACCESS_KEY=your_secret_access_key
supabase secrets set AWS_REGION=us-east-1

# Or via Supabase Dashboard:
# Project Settings → Edge Functions → Secrets
```

## Deployment

### Deploy Edge Functions

```bash
# Deploy detect-faces function
supabase functions deploy detect-faces

# Deploy compare-faces function
supabase functions deploy compare-faces
```

### Verify Deployment

```typescript
import { FaceDetectionService } from './services/faceDetectionService';

const status = await FaceDetectionService.checkDeploymentStatus();
console.log('Edge Functions Status:', status);
// { detectFaces: true, compareFaces: true }
```

## Usage

### 1. Content Upload Flow

```typescript
import { FaceDetectionService } from './services/faceDetectionService';

// When user uploads content
async function handleContentUpload(imageFile: File, contentId: string, userId: string) {
  // Upload image to storage first
  const { data: uploadData } = await supabase.storage
    .from('content')
    .upload(`${userId}/${contentId}`, imageFile);

  const imageUrl = supabase.storage
    .from('content')
    .getPublicUrl(uploadData.path).data.publicUrl;

  // Process for face detection
  const result = await FaceDetectionService.processUploadedContent(
    imageUrl,
    contentId,
    userId,
    'image'
  );

  console.log(`Detected ${result.detections.facesDetected} faces`);
  console.log(`Matched ${result.comparisons.length} Face Pins`);

  // Database triggers automatically:
  // 1. Create appearance_approvals for matched users
  // 2. Send notifications
  // 3. Add to appearance_feed
}
```

### 2. Face Pin Registration

```typescript
import { FaceDetectionService } from './services/faceDetectionService';

// When user registers Face Pin
async function registerFacePin(photos: File[], userId: string) {
  const faceSignatures = [];

  for (const photo of photos) {
    // Upload photo
    const { data: uploadData } = await supabase.storage
      .from('face-pins')
      .upload(`${userId}/${crypto.randomUUID()}`, photo);

    const photoUrl = supabase.storage
      .from('face-pins')
      .getPublicUrl(uploadData.path).data.publicUrl;

    // Detect face in registration photo
    const detection = await FaceDetectionService.detectFaces(
      photoUrl,
      'registration',
      userId,
      'registration'
    );

    faceSignatures.push({
      photoUrl,
      faces: detection.faces,
      captureDate: new Date().toISOString(),
    });
  }

  // Store Face Pin with signatures
  await supabase.from('face_pins').insert({
    user_id: userId,
    face_signature: { signatures: faceSignatures, version: '1.0' },
    enabled: true,
    monetization_enabled: true,
    default_royalty_percentage: 5.0,
  });
}
```

## Cost Considerations

### AWS Rekognition Pricing (as of 2024)

**DetectFaces API:**
- First 1M images/month: $1.00 per 1,000 images
- Next 9M images/month: $0.80 per 1,000 images
- Over 10M images/month: $0.60 per 1,000 images

**CompareFaces API:**
- First 1M face comparisons/month: $1.00 per 1,000 comparisons
- Next 9M comparisons/month: $0.80 per 1,000 comparisons
- Over 10M comparisons/month: $0.60 per 1,000 comparisons

**Example Monthly Costs:**

| Daily Uploads | Monthly Images | DetectFaces | CompareFaces (avg 5 pins) | Total/Month |
|---------------|----------------|-------------|---------------------------|-------------|
| 100           | 3,000          | $3.00       | $15.00                    | $18.00      |
| 1,000         | 30,000         | $30.00      | $150.00                   | $180.00     |
| 10,000        | 300,000        | $300.00     | $1,500.00                 | $1,800.00   |

### Optimization Strategies

1. **Batch Processing** - Group detections by content folder
2. **Caching** - Store detection results in database
3. **Selective Comparison** - Only compare with likely matches
4. **Rate Limiting** - Throttle detection requests
5. **Face Pin Limits** - Limit registered Face Pins per user

## Development Mode (No AWS)

Without AWS credentials, the system runs in mock mode:

```typescript
// Edge Functions automatically detect missing credentials
// and use simulated detection/comparison

const result = await FaceDetectionService.detectFaces(
  imageUrl,
  contentId,
  userId,
  'image'
);

console.log(result.mode); // "mock"
console.log(result.facesDetected); // Random 1-3 faces
// Confidence scores: 85-98%
```

Mock mode is perfect for:
- Development and testing
- UI/UX prototyping
- Demo presentations
- Feature testing without AWS costs

## Security Best Practices

### 1. Credential Management
- ✅ Never commit AWS credentials to git
- ✅ Use Supabase Secrets for all sensitive data
- ✅ Rotate credentials every 90 days
- ✅ Use IAM policies with least privilege

### 2. Data Protection
- ✅ Encrypt face signatures in database
- ✅ Use HTTPS for all API calls
- ✅ Implement RLS on all tables
- ✅ Delete face data on user request

### 3. Privacy Compliance
- ✅ Get explicit consent before registration
- ✅ Allow users to delete data permanently
- ✅ Provide transparency about data usage
- ✅ Comply with GDPR/CCPA regulations

## Troubleshooting

### Edge Functions Not Working

```bash
# Check deployment
supabase functions list

# View logs
supabase functions logs detect-faces
supabase functions logs compare-faces

# Redeploy
supabase functions deploy detect-faces --no-verify-jwt
supabase functions deploy compare-faces --no-verify-jwt
```

### AWS Rekognition Errors

**Error: InvalidParameterException**
- Check image format (JPEG, PNG only)
- Verify image size (< 15MB)
- Ensure image contains faces

**Error: AccessDeniedException**
- Verify IAM permissions
- Check AWS credentials are correct
- Confirm region is correct

**Error: ThrottlingException**
- Implement exponential backoff
- Reduce request rate
- Consider AWS Service Quotas increase

### Low Confidence Scores

- Use high-quality, well-lit photos
- Ensure face is clearly visible
- Avoid sunglasses, masks, or obstructions
- Use multiple angles during registration
- Minimum recommended confidence: 90%

## Monitoring

### Key Metrics to Track

1. **Detection Rate** - % of uploads with faces detected
2. **Match Rate** - % of detections matched to Face Pins
3. **Average Confidence** - Avg similarity score for matches
4. **API Latency** - Time for detection + comparison
5. **Error Rate** - Failed API calls / total calls
6. **Cost per Detection** - AWS costs / total detections

### Database Queries

```sql
-- Total detections today
SELECT COUNT(*) FROM face_detections
WHERE detected_at::date = CURRENT_DATE;

-- Match success rate
SELECT
  COUNT(CASE WHEN detected_user_id IS NOT NULL THEN 1 END) * 100.0 / COUNT(*) as match_rate
FROM face_detections
WHERE detected_at >= NOW() - INTERVAL '7 days';

-- Average confidence
SELECT AVG(confidence_score) as avg_confidence
FROM face_detections
WHERE detected_user_id IS NOT NULL
AND detected_at >= NOW() - INTERVAL '7 days';
```

## Alternative AI Providers

### Azure Face API

```typescript
// Similar setup, replace AWS with Azure SDK
const endpoint = "https://<your-resource>.cognitiveservices.azure.com";
const apiKey = Deno.env.get("AZURE_FACE_API_KEY");
```

### Google Cloud Vision

```typescript
// Use Google Vision Face Detection API
const visionClient = new vision.ImageAnnotatorClient();
```

### Open Source (DeepFace, Face-Recognition)

```typescript
// Self-hosted solution using Python libraries
// Requires more infrastructure but no per-use costs
```

## Production Checklist

- [ ] AWS Account created and billing enabled
- [ ] IAM user with Rekognition permissions created
- [ ] Access keys generated and saved securely
- [ ] Supabase secrets configured
- [ ] Edge Functions deployed successfully
- [ ] Test detection with sample images
- [ ] Test comparison with registered Face Pins
- [ ] Verify database triggers working
- [ ] Set up monitoring and alerts
- [ ] Document credentials in team password manager
- [ ] Configure cost alerts in AWS
- [ ] Test error handling and fallbacks
- [ ] Review privacy policy and terms
- [ ] Train support team on Face Pin system

## Support

For issues or questions:
- AWS Rekognition Docs: https://docs.aws.amazon.com/rekognition/
- Supabase Edge Functions: https://supabase.com/docs/guides/functions
- Face Pin Issues: Create GitHub issue or contact dev team
