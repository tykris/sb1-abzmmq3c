import React, { useState, useRef, useEffect } from 'react';
import { Camera, Eye, Sparkles, RotateCcw, Download, Share2, X, Zap, Target, Shirt } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface ARTryOnItem {
  id: string;
  name: string;
  brand: string;
  category: 'jewelry' | 'accessories' | 'glasses' | 'hats' | 'makeup';
  imageUrl: string;
  arModelUrl: string;
  price: number;
  currency: 'USD' | 'tokens';
  povNodeId: string;
  position: { x: number; y: number };
}

interface POVARTryOnProps {
  povMediaUrl: string;
  arItems: ARTryOnItem[];
  onCloneItem: (itemId: string) => void;
  onShopItem: (itemId: string) => void;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export const POVARTryOn: React.FC<POVARTryOnProps> = ({
  povMediaUrl,
  arItems,
  onCloneItem,
  onShopItem,
  isOpen,
  onClose,
  className = ''
}) => {
  const [selectedItem, setSelectedItem] = useState<ARTryOnItem | null>(null);
  const [isARActive, setIsARActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [arOverlayVisible, setArOverlayVisible] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [tryOnHistory, setTryOnHistory] = useState<string[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    if (isOpen && isARActive) {
      initializeAR();
    } else {
      cleanup();
    }

    return cleanup;
  }, [isOpen, isARActive]);

  const initializeAR = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 640, height: 480 } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraStream(stream);
        
        // Simulate face detection
        setTimeout(() => {
          setFaceDetected(true);
          setArOverlayVisible(true);
        }, 1500);
      }
    } catch (error) {
      console.error('Failed to access camera for AR:', error);
    }
  };

  const cleanup = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setFaceDetected(false);
    setArOverlayVisible(false);
  };

  const handleItemSelect = (item: ARTryOnItem) => {
    setSelectedItem(item);
    setTryOnHistory(prev => [...prev, item.id]);
    
    // Track AR try-on interaction
    trackInteraction(item.povNodeId, 'product', 'try_on', {
      itemId: item.id,
      itemName: item.name,
      brand: item.brand,
      category: item.category,
      arTryOn: true,
      faceDetected
    });
  };

  const handleTakePhoto = () => {
    if (canvasRef.current && videoRef.current && arCanvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const arCanvas = arCanvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw video frame
        ctx.drawImage(video, 0, 0);
        
        // Draw AR overlay
        ctx.drawImage(arCanvas, 0, 0);
        
        // Convert to blob and trigger download
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ar-tryOn-${selectedItem?.name || 'item'}-${Date.now()}.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }
        });
      }
    }
    
    trackInteraction(selectedItem?.povNodeId || 'ar_tryOn', 'product', 'share', {
      action: 'photo_capture',
      itemId: selectedItem?.id,
      arTryOn: true
    });
  };

  const handleShare = () => {
    if (selectedItem) {
      trackInteraction(selectedItem.povNodeId, 'product', 'share', {
        action: 'ar_share',
        itemId: selectedItem.id,
        shareDestination: 'social_media'
      });
    }
  };

  const getCategoryIcon = (category: ARTryOnItem['category']) => {
    switch (category) {
      case 'jewelry': return '💍';
      case 'accessories': return '👜';
      case 'glasses': return '🕶️';
      case 'hats': return '👒';
      case 'makeup': return '💄';
      default: return '✨';
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 bg-black z-50 flex flex-col ${className}`}>
      {/* Header */}
      <div className="bg-black/90 backdrop-blur-xl p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">POV AR Try-On</h2>
              <p className="text-white/80 text-sm">Virtual try-on from cultural moments</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* AR Interface */}
      <div className="flex-1 relative">
        {!isARActive ? (
          /* POV Preview with AR Items */
          <div className="relative h-full">
            <img
              src={povMediaUrl}
              alt="POV content"
              className="w-full h-full object-cover"
            />
            
            {/* AR Item Hotspots */}
            {arItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemSelect(item)}
                className="absolute w-12 h-12 bg-purple-500 rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-all duration-200 shadow-lg animate-pulse"
                style={{
                  left: `${item.position.x}%`,
                  top: `${item.position.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <span className="text-white text-lg">{getCategoryIcon(item.category)}</span>
              </button>
            ))}
            
            {/* AR Try-On Prompt */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-white text-center">
                <h3 className="text-lg font-bold mb-2">Try On Items from this POV</h3>
                <p className="text-white/90 text-sm mb-4">
                  Tap any item to virtually try it on using AR
                </p>
                <button
                  onClick={() => setIsARActive(true)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                >
                  Start AR Try-On
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* AR Camera Interface */
          <div className="relative h-full">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            
            {/* AR Overlay Canvas */}
            <canvas
              ref={arCanvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
            
            {/* Face Detection Status */}
            <div className="absolute top-6 left-6 right-6">
              <div className={`bg-black/60 backdrop-blur-sm rounded-xl p-4 text-white ${
                faceDetected ? 'border-2 border-green-500' : 'border-2 border-yellow-500'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    faceDetected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500 animate-pulse'
                  }`} />
                  <span className="font-medium">
                    {faceDetected ? 'Face detected - AR ready' : 'Position your face in the frame'}
                  </span>
                </div>
                {selectedItem && faceDetected && (
                  <div className="mt-2 text-sm text-white/90">
                    Trying on: {selectedItem.name} by {selectedItem.brand}
                  </div>
                )}
              </div>
            </div>

            {/* AR Item Selector */}
            <div className="absolute bottom-32 left-6 right-6">
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4">
                <h4 className="text-white font-medium mb-3">Available Items</h4>
                <div className="flex space-x-3 overflow-x-auto">
                  {arItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemSelect(item)}
                      className={`flex-shrink-0 p-3 rounded-lg transition-all ${
                        selectedItem?.id === item.id
                          ? 'bg-purple-500 border-2 border-white'
                          : 'bg-white/20 hover:bg-white/30'
                      }`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover mb-2"
                      />
                      <div className="text-white text-xs text-center">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-white/80">${item.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AR Controls */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setIsARActive(false)}
                  className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                >
                  <RotateCcw className="w-6 h-6 text-white" />
                </button>

                <div className="flex space-x-4">
                  <button
                    onClick={handleTakePhoto}
                    disabled={!faceDetected || !selectedItem}
                    className="p-4 bg-white/20 hover:bg-white/30 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Camera className="w-8 h-8 text-white" />
                  </button>
                  
                  {selectedItem && (
                    <button
                      onClick={() => onCloneItem(selectedItem.id)}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                    >
                      Clone This Look
                    </button>
                  )}
                </div>

                <button
                  onClick={handleShare}
                  disabled={!selectedItem}
                  className="p-3 bg-white/20 hover:bg-white/30 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Share2 className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hidden Canvas for Photo Capture */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};