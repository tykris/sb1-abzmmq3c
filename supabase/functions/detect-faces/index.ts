import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface DetectFacesRequest {
  imageUrl: string;
  contentId: string;
  uploaderId: string;
  contentType: string;
}

interface DetectedFace {
  boundingBox: {
    width: number;
    height: number;
    left: number;
    top: number;
  };
  confidence: number;
  faceId?: string;
  landmarks?: any[];
  quality?: any;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const awsAccessKeyId = Deno.env.get("AWS_ACCESS_KEY_ID");
    const awsSecretAccessKey = Deno.env.get("AWS_SECRET_ACCESS_KEY");
    const awsRegion = Deno.env.get("AWS_REGION") || "us-east-1";

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { imageUrl, contentId, uploaderId, contentType }: DetectFacesRequest = await req.json();

    if (!imageUrl || !contentId || !uploaderId) {
      throw new Error("Missing required fields: imageUrl, contentId, uploaderId");
    }

    // Check if AWS credentials are configured
    if (!awsAccessKeyId || !awsSecretAccessKey) {
      console.warn("AWS credentials not configured, using mock detection");

      // Mock detection for development/testing
      const mockFaces: DetectedFace[] = [
        {
          boundingBox: { width: 0.15, height: 0.2, left: 0.3, top: 0.25 },
          confidence: 95.5,
          faceId: `mock-face-${crypto.randomUUID()}`,
        },
      ];

      // Process mock detections
      await processFaceDetections(supabase, mockFaces, contentId, uploaderId, contentType);

      return new Response(
        JSON.stringify({
          success: true,
          facesDetected: mockFaces.length,
          faces: mockFaces,
          mode: "mock",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // AWS Rekognition integration
    const detectedFaces = await detectFacesWithRekognition(
      imageUrl,
      awsAccessKeyId,
      awsSecretAccessKey,
      awsRegion
    );

    // Process detections and store in database
    await processFaceDetections(supabase, detectedFaces, contentId, uploaderId, contentType);

    return new Response(
      JSON.stringify({
        success: true,
        facesDetected: detectedFaces.length,
        faces: detectedFaces,
        mode: "aws-rekognition",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Face detection error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

async function detectFacesWithRekognition(
  imageUrl: string,
  accessKeyId: string,
  secretAccessKey: string,
  region: string
): Promise<DetectedFace[]> {
  const endpoint = `https://rekognition.${region}.amazonaws.com`;

  // Download image
  const imageResponse = await fetch(imageUrl);
  const imageBuffer = await imageResponse.arrayBuffer();
  const imageBytes = new Uint8Array(imageBuffer);

  // AWS Signature V4
  const service = "rekognition";
  const method = "POST";
  const canonicalUri = "/";
  const host = `rekognition.${region}.amazonaws.com`;
  const amzTarget = "RekognitionService.DetectFaces";

  const requestBody = JSON.stringify({
    Image: {
      Bytes: Array.from(imageBytes),
    },
    Attributes: ["ALL"],
  });

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.substring(0, 8);

  // Create canonical headers
  const canonicalHeaders = `content-type:application/x-amz-json-1.1\nhost:${host}\nx-amz-date:${amzDate}\nx-amz-target:${amzTarget}\n`;
  const signedHeaders = "content-type;host;x-amz-date;x-amz-target";

  // Create payload hash
  const payloadHash = await sha256(requestBody);

  // Create canonical request
  const canonicalRequest = `${method}\n${canonicalUri}\n\n${canonicalHeaders}\n${signedHeaders}\n${payloadHash}`;

  // Create string to sign
  const algorithm = "AWS4-HMAC-SHA256";
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const canonicalRequestHash = await sha256(canonicalRequest);
  const stringToSign = `${algorithm}\n${amzDate}\n${credentialScope}\n${canonicalRequestHash}`;

  // Calculate signature
  const signingKey = await getSignatureKey(secretAccessKey, dateStamp, region, service);
  const signature = await hmacSha256(signingKey, stringToSign);

  // Create authorization header
  const authorizationHeader = `${algorithm} Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  // Make request to AWS Rekognition
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-amz-json-1.1",
      "X-Amz-Date": amzDate,
      "X-Amz-Target": amzTarget,
      Authorization: authorizationHeader,
    },
    body: requestBody,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`AWS Rekognition error: ${response.status} - ${errorText}`);
  }

  const result = await response.json();

  // Transform AWS response to our format
  return (result.FaceDetails || []).map((face: any) => ({
    boundingBox: {
      width: face.BoundingBox.Width,
      height: face.BoundingBox.Height,
      left: face.BoundingBox.Left,
      top: face.BoundingBox.Top,
    },
    confidence: face.Confidence,
    landmarks: face.Landmarks,
    quality: face.Quality,
  }));
}

async function processFaceDetections(
  supabase: any,
  faces: DetectedFace[],
  contentId: string,
  uploaderId: string,
  contentType: string
) {
  // Get all registered Face Pins
  const { data: facePins, error: pinsError } = await supabase
    .from("face_pins")
    .select("*")
    .eq("enabled", true);

  if (pinsError) throw pinsError;

  // For each detected face, try to match with registered Face Pins
  for (const face of faces) {
    let matchedUserId = null;
    let matchConfidence = face.confidence;

    // In production, you would compare face features here
    // For now, we'll create a detection without matching
    // The comparison function will handle matching

    const { error: insertError } = await supabase
      .from("face_detections")
      .insert({
        content_id: contentId,
        content_type: contentType,
        detected_user_id: matchedUserId,
        uploader_id: uploaderId,
        confidence_score: matchConfidence,
        bounding_box: face.boundingBox,
        status: matchedUserId ? "pending" : "unmatched",
      });

    if (insertError) {
      console.error("Error inserting detection:", insertError);
    }
  }
}

// Crypto utilities for AWS Signature V4
async function sha256(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256(key: Uint8Array, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyObject = await crypto.subtle.importKey(
    "raw",
    key,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", keyObject, encoder.encode(message));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getSignatureKey(
  key: string,
  dateStamp: string,
  region: string,
  service: string
): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const kDate = await hmacSha256Raw(encoder.encode(`AWS4${key}`), dateStamp);
  const kRegion = await hmacSha256Raw(kDate, region);
  const kService = await hmacSha256Raw(kRegion, service);
  const kSigning = await hmacSha256Raw(kService, "aws4_request");
  return kSigning;
}

async function hmacSha256Raw(key: Uint8Array, message: string): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const keyObject = await crypto.subtle.importKey(
    "raw",
    key,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", keyObject, encoder.encode(message));
  return new Uint8Array(signature);
}
