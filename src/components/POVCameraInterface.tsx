import React, { useState, useRef, useEffect } from 'react';
import { Camera, Video, Play, Square, RotateCcw, Sparkles, Eye, Users, Zap, Tag, Clock, MapPin, Shirt } from 'lucide-react';
import { useCollaborativePOV } from '../hooks/useCollaborativePOV';
import { usePOVIntelligence } from '../hooks/usePOVIntelligence';
import { useWardrobe } from '../hooks/useWardrobe';

interface POVCameraInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
  onPOVCreated: (povData: any) => void;
}

export const POVCameraInterface: React.FC<POVCameraInterfaceProps> = ({
  isOpen,
  onClose,
  onPOVCreated
}) => {
  const [cameraMode, setCameraMode] = useState<'highlight' | 'pov' | 'live'>('pov');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showChainPrompt, setShowChainPrompt] = useState(false);
  const [detectedOutfits, setDetectedOutfits] = useState<string[]>([]);
  const [sceneAnalysis, setSceneAnalysis] = useState<any>(null);
  const [povChainData, setPovChainData] = useState<any>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { createPOVChain, addSegmentToChain } = useCollaborativePOV();
  const { scanOutfitAndScene, analyzePOVContext } = usePOVIntelligence();
  const { items: wardrobeItems } = useWardrobe();

  useEffect(() => {
    if (isOpen) {
      initializeCamera();
      runSceneAnalysis();
    } else {
      cleanup();
    }

    return cleanup;
  }, [isOpen]);

  const initializeCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' }, 
        audio: true 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch (error) {
      console.error('Failed to access camera:', error);
    }
  };

  const runSceneAnalysis = async () => {
    // Simulate Taste AI™ pre-scanning scene
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock scene analysis
    const analysis = {
      location: 'Paris Fashion Week - Dior Backstage',
      culturalSignificance: 'Exclusive backstage access to haute couture preparation',
      detectedElements: ['luxury-fashion', 'backstage-energy', 'preparation-ritual'],
      suggestedPOVType: 'behind_scenes',
      chainOpportunity: true,
      chainSuggestion: 'Start a POV Chain for the full runway experience'
    };
    
    setSceneAnalysis(analysis);
    
    // Trigger POV Chain prompt if scene suggests it
    if (analysis.chainOpportunity) {
      setTimeout(() => setShowChainPrompt(true), 2000);
    }

    // Run Wardrobe AI™ outfit detection
    const outfitAnalysis = await scanOutfitAndScene();
    setDetectedOutfits(outfitAnalysis.detectedItems);
  };

  const startRecording = () => {
    if (!streamRef.current) return;

    const mediaRecorder = new MediaRecorder(streamRef.current);
    const chunks: Blob[] = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const videoUrl = URL.createObjectURL(blob);
      handleRecordingComplete(videoUrl);
    };

    mediaRecorder.start();
    recordingRef.current = mediaRecorder;
    setIsRecording(true);
    setRecordingTime(0);

    // Start timer
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (recordingRef.current && recordingRef.current.state === 'recording') {
      recordingRef.current.stop();
    }
    
    setIsRecording(false);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleRecordingComplete = (videoUrl: string) => {
    // Create POV data with all metadata
    const povData = {
      mediaUrl: videoUrl,
      mediaType: 'video',
      duration: recordingTime,
      caption: '',
      location: sceneAnalysis?.location || 'Unknown Location',
      culturalContext: sceneAnalysis?.culturalSignificance || '',
      detectedOutfits,
      sceneAnalysis,
      facePinVerified: true, // Mock verification
      timestamp: new Date(),
      isChainStarter: povChainData !== null
    };

    onPOVCreated(povData);
  };

  const handleStartPOVChain = async () => {
    const chainData = {
      title: 'Dior Runway – Backstage',
      description: 'Behind the scenes at Paris Fashion Week',
      creatorId: 'demo-user',
      creatorName: 'Demo User',
      creatorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      type: 'sequential' as const,
      status: 'active' as const,
      povSegments: [],
      totalDuration: 0,
      participantCount: 1,
      culturalContext: {
        event: 'Paris Fashion Week - Dior Show',
        location: 'Paris, France',
        significance: 'Exclusive backstage access to haute couture preparation',
        traditions: ['French haute couture', 'Fashion week heritage', 'Artisanal craftsmanship']
      },
      highlightFolderId: `folder_dior_${Date.now()}`,
      folderName: 'Dior Paris Fashion Week 2024',
      tasteGraphAlignment: 0.95,
      culturalResonance: 0.92,
      authenticityScore: 0.98
    };

    const newChain = await createPOVChain(chainData);
    setPovChainData(newChain);
    setShowChainPrompt(false);
  };

  const cleanup = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    if (recordingRef.current && recordingRef.current.state === 'recording') {
      recordingRef.current.stop();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Camera View */}
      <div className="flex-1 relative">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Scene Analysis Overlay */}
        {sceneAnalysis && (
          <div className="absolute top-6 left-6 right-6">
            <div className="glass-card p-4 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <Eye className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium">Wardrobe AI™ Scene Analysis</span>
              </div>
              <div className="text-sm space-y-1">
                <div><strong>Location:</strong> {sceneAnalysis.location}</div>
                <div><strong>Cultural Context:</strong> {sceneAnalysis.culturalSignificance}</div>
                <div><strong>SKU Matches:</strong> {detectedOutfits.length} items detected</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {sceneAnalysis.detectedElements.map((element: string, index: number) => (
                    <span key={index} className="px-2 py-1 bg-purple-500/20 rounded-full text-xs">
                      {element}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-white/20 text-xs text-white/80">
                Computer Vision + SKU Match • Clone Commerce™ Ready
              </div>
            </div>
          </div>
        )}

        {/* POV Chain Prompt */}
        {showChainPrompt && !povChainData && (
          <div className="absolute top-1/3 left-6 right-6">
            <div className="glass-card p-6 text-white animate-slide-up">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Start a POV Chain?</h3>
                  <p className="text-sm text-gray-300">Link multiple POVs into one event narrative</p>
                </div>
              </div>
              
              <div className="bg-purple-500/20 rounded-lg p-3 mb-4">
                <div className="text-sm font-medium mb-1">Suggested Chain:</div>
                <div className="text-sm">"Dior Runway – Backstage → Runway → After-party"</div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowChainPrompt(false)}
                  className="flex-1 bg-white/20 hover:bg-white/30 py-2 rounded-lg font-medium transition-colors"
                >
                  Maybe Later
                </button>
                <button
                  onClick={handleStartPOVChain}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-colors"
                >
                  Start Chain
                </button>
              </div>
            </div>
          </div>
        )}

        {/* POV Chain Active Indicator */}
        {povChainData && (
          <div className="absolute top-6 left-6">
            <div className="glass-card p-3 text-white">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">POV Chain Active</span>
              </div>
              <div className="text-xs text-gray-300 mt-1">{povChainData.title}</div>
            </div>
          </div>
        )}

        {/* Wardrobe AI™ Outfit Detection */}
        {detectedOutfits.length > 0 && (
          <div className="absolute bottom-32 left-6 right-6">
            <div className="glass-card p-4 text-white">
              <div className="flex items-center space-x-2 mb-3">
                <Shirt className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Wardrobe AI™ + SKU Match</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {detectedOutfits.map((item, index) => (
                  <button
                    key={index}
                    className="px-3 py-1 bg-green-500/20 hover:bg-green-500/30 rounded-full text-xs transition-colors flex items-center space-x-1"
                  >
                    <Tag className="w-3 h-3" />
                    <span>{item.replace('-', ' ')}</span>
                  </button>
                ))}
              </div>
              <div className="mt-2 text-xs text-green-300">
                Real-time product catalogue integration
              </div>
            </div>
          </div>
        )}

        {/* No Detection Fallback */}
        {detectedOutfits.length === 0 && !isRecording && (
          <div className="absolute bottom-32 left-6 right-6">
            <div className="glass-card p-4 text-white">
              <div className="flex items-center space-x-2 mb-3">
                <Shirt className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium">No Products Auto-Detected</span>
              </div>
              <div className="text-xs text-yellow-300 mb-3">
                Wardrobe AI™ didn't find products in this scene. You can add them manually after recording.
              </div>
              <div className="bg-yellow-500/20 rounded-lg p-2">
                <div className="text-xs text-yellow-200">
                  💡 Tip: Manual tags help train Wardrobe AI™ for better future detection
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recording Timer */}
        {isRecording && (
          <div className="absolute top-6 right-6">
            <div className="bg-red-500 text-white px-4 py-2 rounded-full flex items-center space-x-2">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="font-mono font-bold">{formatTime(recordingTime)}</span>
            </div>
          </div>
        )}

        {/* Recording Progress Ring */}
        {isRecording && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="white"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={`${(recordingTime / 30) * 283} 283`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-lg">{30 - recordingTime}s</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="bg-black/90 backdrop-blur-xl p-6">
        {/* Mode Selector */}
        <div className="flex justify-center space-x-4 mb-6">
          {[
            { id: 'highlight', label: 'Highlight', icon: Sparkles },
            { id: 'pov', label: 'POV', icon: Eye },
            { id: 'live', label: 'Live', icon: Users }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCameraMode(id as typeof cameraMode)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
                cameraMode === id
                  ? 'bg-white text-black'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </div>

        {/* POV Chain Tooltip */}
        {cameraMode === 'pov' && !povChainData && (
          <div className="text-center mb-4">
            <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-300 px-3 py-2 rounded-full text-sm">
              <Users className="w-4 h-4" />
              <span>Link multiple POVs into one event narrative</span>
            </div>
          </div>
        )}

        {/* Main Controls */}
        <div className="flex items-center justify-between">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <RotateCcw className="w-6 h-6" />
          </button>

          {/* Record Button */}
          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={recordingTime >= 30}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
              isRecording
                ? 'bg-red-500 hover:bg-red-600 scale-110'
                : 'bg-white hover:bg-gray-100 hover:scale-105'
            }`}
          >
            {isRecording ? (
              <Square className="w-8 h-8 text-white" />
            ) : (
              <div className={`w-6 h-6 rounded-full ${
                cameraMode === 'pov' ? 'bg-purple-500' : 
                cameraMode === 'live' ? 'bg-red-500' : 
                'bg-gray-900'
              }`} />
            )}
          </button>

          {/* Tag Outfits Micro-Button */}
          <button
            className="w-12 h-12 bg-blue-500/20 hover:bg-blue-500/30 rounded-full flex items-center justify-center text-blue-300 transition-colors relative"
          >
            <Shirt className="w-6 h-6" />
            {detectedOutfits.length > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{detectedOutfits.length}</span>
              </div>
            )}
          </button>
        </div>

        {/* Recording Status */}
        {isRecording && (
          <div className="text-center mt-4">
            <div className="text-white text-sm">
              Recording POV {povChainData ? 'Chain Segment' : 'Highlight'}
            </div>
            {povChainData && (
              <div className="text-purple-300 text-xs mt-1">
                Chain: {povChainData.title}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};