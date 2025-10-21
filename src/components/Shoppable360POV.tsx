import React, { useState, useRef, useEffect } from 'react';
import { RotateCcw, Maximize, Eye, ShoppingBag, Compass, Target, Zap, Globe } from 'lucide-react';
import { useInteractionTracker } from '../hooks/useInteractionTracker';

interface POV360Hotspot {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: 'USD' | 'tokens';
  imageUrl: string;
  sphericalCoords: {
    theta: number; // horizontal angle (0-360)
    phi: number;   // vertical angle (0-180)
  };
  productId: string;
  povNodeId: string;
  isVisible: boolean;
  culturalContext?: string;
}

interface ViewportState {
  yaw: number;   // horizontal rotation
  pitch: number; // vertical rotation
  fov: number;   // field of view
}

interface Shoppable360POVProps {
  mediaUrl: string;
  hotspots: POV360Hotspot[];
  onCloneItem: (itemId: string) => void;
  onShopItem: (itemId: string) => void;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export const Shoppable360POV: React.FC<Shoppable360POVProps> = ({
  mediaUrl,
  hotspots,
  onCloneItem,
  onShopItem,
  isOpen,
  onClose,
  className = ''
}) => {
  const [viewport, setViewport] = useState<ViewportState>({
    yaw: 0,
    pitch: 0,
    fov: 90
  });
  const [isDragging, setIsDragging] = useState(false);
  const [visibleHotspots, setVisibleHotspots] = useState<POV360Hotspot[]>([]);
  const [selectedHotspot, setSelectedHotspot] = useState<POV360Hotspot | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [gyroscopeEnabled, setGyroscopeEnabled] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastMousePos = useRef({ x: 0, y: 0 });
  
  const { trackInteraction } = useInteractionTracker();

  useEffect(() => {
    if (isOpen) {
      initializeViewer();
      requestGyroscopePermission();
    }
  }, [isOpen]);

  useEffect(() => {
    updateVisibleHotspots();
  }, [viewport, hotspots]);

  const initializeViewer = async () => {
    setIsLoading(true);
    
    // Simulate 360° video loading
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    
    // Track 360° POV view
    trackInteraction('360_pov_view', 'folder', 'view', {
      mediaUrl,
      hotspotsCount: hotspots.length,
      immersiveExperience: true
    });
  };

  const requestGyroscopePermission = async () => {
    if ('DeviceOrientationEvent' in window && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission === 'granted') {
          setGyroscopeEnabled(true);
          window.addEventListener('deviceorientation', handleDeviceOrientation);
        }
      } catch (error) {
        console.log('Gyroscope permission denied');
      }
    }
  };

  const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
    if (gyroscopeEnabled && event.alpha !== null && event.beta !== null) {
      setViewport(prev => ({
        ...prev,
        yaw: event.alpha,
        pitch: Math.max(-90, Math.min(90, event.beta - 90))
      }));
    }
  };

  const updateVisibleHotspots = () => {
    const visible = hotspots.filter(hotspot => {
      // Calculate if hotspot is within current field of view
      const angleDiff = Math.abs(hotspot.sphericalCoords.theta - viewport.yaw);
      const pitchDiff = Math.abs(hotspot.sphericalCoords.phi - (viewport.pitch + 90));
      
      return angleDiff <= viewport.fov / 2 && pitchDiff <= viewport.fov / 2;
    });
    
    setVisibleHotspots(visible);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMousePos.current.x;
    const deltaY = e.clientY - lastMousePos.current.y;
    
    setViewport(prev => ({
      ...prev,
      yaw: (prev.yaw + deltaX * 0.5) % 360,
      pitch: Math.max(-90, Math.min(90, prev.pitch + deltaY * 0.5))
    }));
    
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleHotspotClick = (hotspot: POV360Hotspot) => {
    setSelectedHotspot(hotspot);
    
    trackInteraction(hotspot.povNodeId, 'product', 'view', {
      itemId: hotspot.id,
      itemName: hotspot.name,
      brand: hotspot.brand,
      immersive360: true,
      viewportPosition: viewport
    });
  };

  const convertSphericalToScreen = (spherical: { theta: number; phi: number }) => {
    // Convert spherical coordinates to screen position based on current viewport
    const relativeTheta = spherical.theta - viewport.yaw;
    const relativePhi = spherical.phi - (viewport.pitch + 90);
    
    // Simple projection (would be more complex in real implementation)
    const x = 50 + (relativeTheta / viewport.fov) * 50;
    const y = 50 + (relativePhi / viewport.fov) * 50;
    
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  return (
    <div className={`fixed inset-0 bg-black z-50 flex flex-col ${className}`}>
      {/* Header */}
      <div className="bg-black/90 backdrop-blur-xl p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">360° Shoppable POV</h2>
              <p className="text-white/80 text-sm">Immersive cultural shopping experience</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-white/80 text-sm">
              {visibleHotspots.length} items in view
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* 360° Viewer */}
      <div className="flex-1 relative overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-white">
              <Globe className="w-12 h-12 mx-auto mb-4 animate-spin" />
              <p>Loading immersive experience...</p>
            </div>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="relative w-full h-full cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* 360° Video/Image */}
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-100"
              style={{
                backgroundImage: `url(${mediaUrl})`,
                transform: `rotateY(${viewport.yaw}deg) rotateX(${viewport.pitch}deg)`
              }}
            />

            {/* Visible Hotspots */}
            {visibleHotspots.map((hotspot) => {
              const screenPos = convertSphericalToScreen(hotspot.sphericalCoords);
              
              return (
                <button
                  key={hotspot.id}
                  onClick={() => handleHotspotClick(hotspot)}
                  className="absolute w-12 h-12 bg-purple-500 rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-all duration-200 shadow-lg animate-pulse"
                  style={{
                    left: `${screenPos.x}%`,
                    top: `${screenPos.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <ShoppingBag className="w-5 h-5 text-white" />
                </button>
              );
            })}

            {/* Navigation Compass */}
            <div className="absolute top-6 right-6">
              <div className="w-16 h-16 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                <Compass 
                  className="w-8 h-8 text-white"
                  style={{ transform: `rotate(${viewport.yaw}deg)` }}
                />
              </div>
            </div>

            {/* Gyroscope Indicator */}
            {gyroscopeEnabled && (
              <div className="absolute top-6 left-6">
                <div className="bg-green-500/20 border border-green-500 rounded-lg px-3 py-2">
                  <div className="flex items-center space-x-2 text-green-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Gyroscope Active</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected Hotspot Details */}
      {selectedHotspot && (
        <div className="bg-black/90 backdrop-blur-xl p-6 border-t border-white/10">
          <div className="flex items-center space-x-4">
            <img
              src={selectedHotspot.imageUrl}
              alt={selectedHotspot.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-white/20"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">{selectedHotspot.name}</h3>
              <p className="text-white/80">{selectedHotspot.brand}</p>
              <div className="text-xl font-bold text-purple-400">
                {selectedHotspot.currency === 'USD' ? '$' : ''}{selectedHotspot.price}
                {selectedHotspot.currency === 'tokens' ? ' tokens' : ''}
              </div>
              {selectedHotspot.culturalContext && (
                <p className="text-white/70 text-sm mt-1">{selectedHotspot.culturalContext}</p>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => onCloneItem(selectedHotspot.id)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
              >
                Clone
              </button>
              <button
                onClick={() => onShopItem(selectedHotspot.id)}
                className="border border-white/30 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors font-medium"
              >
                Shop
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 pointer-events-none">
        <div className="bg-black/60 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
          {gyroscopeEnabled ? 'Move your device to look around' : 'Drag to explore • Tap items to shop'}
        </div>
      </div>
    </div>
  );
};