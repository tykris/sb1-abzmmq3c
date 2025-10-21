import { supabase } from '../lib/supabase';

export interface FaceDetection {
  faceId: string;
  boundingBox: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  confidence: number;
  matchedUserId?: string;
  requiresConsent: boolean;
}

export interface DetectionResult {
  detections: {
    facesDetected: number;
    faces: FaceDetection[];
  };
  processing: {
    status: 'complete' | 'pending' | 'failed';
    duration: number;
  };
}

export class FaceDetectionService {
  static async processUploadedContent(
    imageUrl: string,
    contentId: string,
    uploaderId: string,
    contentType: 'image' | 'video'
  ): Promise<DetectionResult> {
    try {
      const startTime = Date.now();

      const { data, error } = await supabase.functions.invoke('detect-faces', {
        body: {
          imageUrl,
          contentId,
          uploaderId
        }
      });

      if (error) {
        console.error('Face detection error:', error);
        return {
          detections: {
            facesDetected: 0,
            faces: []
          },
          processing: {
            status: 'failed',
            duration: Date.now() - startTime
          }
        };
      }

      const faces: FaceDetection[] = (data?.faces || []).map((face: any, index: number) => ({
        faceId: `face-${contentId}-${index}`,
        boundingBox: face.BoundingBox || {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        confidence: face.Confidence || 0,
        matchedUserId: face.matchedUserId,
        requiresConsent: !!face.matchedUserId
      }));

      if (faces.length > 0 && faces.some(f => f.matchedUserId)) {
        await supabase.from('facepin_appearances').insert(
          faces
            .filter(f => f.matchedUserId)
            .map(face => ({
              facepin_id: face.matchedUserId,
              content_id: contentId,
              appearance_context: 'detected',
              bounding_box: face.boundingBox,
              confidence_score: face.confidence,
              status: 'pending_review',
              detected_at: new Date().toISOString()
            }))
        );
      }

      return {
        detections: {
          facesDetected: faces.length,
          faces
        },
        processing: {
          status: 'complete',
          duration: Date.now() - startTime
        }
      };
    } catch (error) {
      console.error('Face detection service error:', error);
      return {
        detections: {
          facesDetected: 0,
          faces: []
        },
        processing: {
          status: 'failed',
          duration: 0
        }
      };
    }
  }

  static async compareFaces(
    sourceImageUrl: string,
    targetImageUrl: string
  ): Promise<{ similarity: number; isMatch: boolean }> {
    try {
      const { data, error } = await supabase.functions.invoke('compare-faces', {
        body: {
          sourceImageUrl,
          targetImageUrl
        }
      });

      if (error) throw error;

      return {
        similarity: data?.similarity || 0,
        isMatch: data?.similarity > 80
      };
    } catch (error) {
      console.error('Face comparison error:', error);
      return {
        similarity: 0,
        isMatch: false
      };
    }
  }
}
