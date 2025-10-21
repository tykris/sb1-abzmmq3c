import React, { useState, useRef, useEffect } from 'react';
import { Brain, Eye, Heart, Globe, Sparkles, Play, Pause, Volume2, VolumeX, Maximize, Share2, Bookmark, Users, Star, ShoppingBag, GraduationCap, Map, Clock, Camera, Headphones } from 'lucide-react';
import { POVMemoryPalace as POVMemoryPalaceType, SpatialRoom, CulturalArtifact, MemoryAnchor, EmotionalState } from '../types/povMemoryPalace';
import { useInteractionTracker } from '../hooks/useInteractionTracker';
import { useAppContext } from '../context/AppContext';

interface POVMemoryPalaceProps {
  palace: POVMemoryPalaceType;
  isOpen: boolean;
  onClose: () => void;
  onContribute?: (contribution: any) => void;
  onShopMemory?: (memoryId: string) => void;
  onBookExperience?: (experienceId: string) => void;
}

export const POVMemoryPalace: React.FC<POVMemoryPalaceProps> = ({
  palace,
  isOpen,
  onClose,
  onContribute,
  onShopMemory,
  onBookExperience
}) => {
  const [currentRoom, setCurrentRoom] = useState<SpatialRoom | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<CulturalArtifact | null>(null);
  const [isNarratorActive, setIsNarratorActive] = useState(true);
  const [currentEmotionalState, setCurrentEmotionalState] = useState<EmotionalState | null>(null);
  const [visitStartTime] = useState(Date.now());
  const [exploredArtifacts, setExploredArtifacts] = useState<Set<string>>(new Set());
  const [culturalInsights, setCulturalInsights] = useState<string[]>([]);
  const [showCulturalDialogue, setShowCulturalDialogue] = useState(false);
  const [memoryPath, setMemoryPath] = useState<string[]>([]);
  const [isRecordingMemory, setIsRecordingMemory] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const { trackInteraction } = useInteractionTracker();
  const { state, addCultureTokens } = useAppContext();

  useEffect(() => {
    if (isOpen && palace.spatialLayout.length > 0) {
      setCurrentRoom(palace.spatialLayout[0]);
      initializeMemoryPalace();
    }
  }, [isOpen, palace]);

  const initializeMemoryPalace = async () => {
    // Track entry into Memory Palace
    trackInteraction(palace.id, 'folder', 'view', {
      palaceType: 'memory_palace',
      originalPOVId: palace.originalPOVId,
      culturalContext: palace.title
    });

    // Start AI narrator if enabled
    if (isNarratorActive && palace.aiNarrator) {
      playNarratorIntroduction();
    }

    // Initialize spatial audio
    if (currentRoom?.ambientAudio) {
      playAmbientAudio(currentRoom.ambientAudio);
    }
  };

  const playNarratorIntroduction = () => {
    // Simulate AI narrator introduction
    const introduction = `Welcome to ${palace.title}. I am your cultural guide, here to help you explore the deeper meanings and connections within this space. Each artifact holds stories, each room carries cultural significance. Take your time to explore, and I'll share insights as you discover.`;
    
    // In production, this would use text-to-speech with the narrator's voice profile
    console.log('AI Narrator:', introduction);
  };

  const playAmbientAudio = (audioUrl: string) => {
    if (audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(console.error);
    }
  };

  const handleRoomTransition = (roomId: string) => {
    const newRoom = palace.spatialLayout.find(r => r.id === roomId);
    if (newRoom) {
      setCurrentRoom(newRoom);
      setMemoryPath(prev => [...prev, roomId]);
      
      // Update ambient audio
      if (newRoom.ambientAudio) {
        playAmbientAudio(newRoom.ambientAudio);
      }

      // Trigger memory anchors in new room
      triggerRoomMemories(newRoom);
      
      trackInteraction(palace.id, 'folder', 'view', {
        action: 'room_transition',
        roomId,
        roomName: newRoom.name
      });
    }
  };

  const triggerRoomMemories = (room: SpatialRoom) => {
    // Simulate memory triggers based on room entry
    room.memoryTriggers.forEach(trigger => {
      if (Math.random() < 0.7) { // 70% chance to trigger
        const emotionalState: EmotionalState = {
          timestamp: Date.now() - visitStartTime,
          emotion: getRandomEmotion(),
          intensity: Math.random() * 0.5 + 0.5,
          trigger: trigger.triggerContent,
          culturalResonance: trigger.culturalSignificance
        };
        setCurrentEmotionalState(emotionalState);
        
        // Add cultural insight
        setCulturalInsights(prev => [...prev, trigger.memoryContent]);
      }
    });
  };

  const getRandomEmotion = (): EmotionalState['emotion'] => {
    const emotions: EmotionalState['emotion'][] = ['wonder', 'nostalgia', 'inspiration', 'connection', 'learning', 'desire'];
    return emotions[Math.floor(Math.random() * emotions.length)];
  };

  const handleArtifactInteraction = (artifact: CulturalArtifact) => {
    setSelectedArtifact(artifact);
    setExploredArtifacts(prev => new Set(prev).add(artifact.id));
    
    // Award culture tokens for cultural exploration
    addCultureTokens(5);
    
    // Track artifact interaction
    trackInteraction(palace.id, 'folder', 'view', {
      action: 'artifact_interaction',
      artifactId: artifact.id,
      artifactType: artifact.type,
      culturalSignificance: artifact.culturalSignificance
    });

    // Trigger AI narrator explanation
    if (isNarratorActive) {
      narrateArtifact(artifact);
    }
  };

  const narrateArtifact = (artifact: CulturalArtifact) => {
    const narration = `This ${artifact.name} represents ${artifact.culturalSignificance}. ${artifact.memoryStory}`;
    console.log('AI Narrator:', narration);
    
    // In production, this would use text-to-speech
    // and could be personalized based on user's cultural background
  };

  const handleMemoryContribution = (contributionData: any) => {
    const contribution = {
      id: `contribution_${Date.now()}`,
      userId: state.user?.id || '',
      username: state.user?.name || 'Anonymous',
      contributionType: contributionData.type,
      content: contributionData.content,
      position: contributionData.position,
      culturalValue: 0.8,
      communityValidation: 0,
      addedAt: new Date(),
      isApproved: false
    };

    onContribute?.(contribution);
    
    // Award tokens for contributing to cultural memory
    addCultureTokens(15);
    
    trackInteraction(palace.id, 'folder', 'save', {
      action: 'memory_contribution',
      contributionType: contributionData.type
    });
  };

  const handleShoppableMemoryClick = (memoryId: string) => {
    const memory = palace.shoppableMemories.find(m => m.id === memoryId);
    if (memory) {
      onShopMemory?.(memoryId);
      
      trackInteraction(palace.id, 'product', 'view', {
        action: 'shoppable_memory',
        memoryId,
        experienceType: memory.experienceType
      });
    }
  };

  const getEmotionColor = (emotion: EmotionalState['emotion']) => {
    switch (emotion) {
      case 'wonder': return 'text-purple-600';
      case 'nostalgia': return 'text-blue-600';
      case 'inspiration': return 'text-green-600';
      case 'connection': return 'text-blue-600';
      case 'learning': return 'text-orange-600';
      case 'desire': return 'text-red-600';
    }
  };

  const getEmotionIcon = (emotion: EmotionalState['emotion']) => {
    switch (emotion) {
      case 'wonder': return Sparkles;
      case 'nostalgia': return Heart;
      case 'inspiration': return Star;
      case 'connection': return Users;
      case 'learning': return GraduationCap;
      case 'desire': return ShoppingBag;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="bg-black/90 backdrop-blur-xl p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">POV Memory Palace™</h2>
              <p className="text-white/80 text-sm">{palace.title}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Narrator Toggle */}
            <button
              onClick={() => setIsNarratorActive(!isNarratorActive)}
              className={`p-2 rounded-full transition-colors ${
                isNarratorActive ? 'bg-purple-500 text-white' : 'bg-white/20 text-white/60'
              }`}
            >
              {isNarratorActive ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Experience */}
      <div className="flex-1 relative overflow-hidden">
        {/* 3D Spatial Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          onClick={(e) => {
            // Handle spatial interactions
            const rect = canvasRef.current?.getBoundingClientRect();
            if (rect) {
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              // Convert to 3D coordinates and check for artifact interactions
            }
          }}
        />

        {/* Current Room Overlay */}
        {currentRoom && (
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60">
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 text-white">
                <h3 className="text-lg font-bold mb-2">{currentRoom.name}</h3>
                <p className="text-sm text-white/90 mb-3">{currentRoom.description}</p>
                
                {/* Interactive Elements */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {currentRoom.interactiveElements.map((element) => (
                    <button
                      key={element.elementId}
                      className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs transition-colors"
                    >
                      {element.elementType.replace('_', ' ')}
                    </button>
                  ))}
                </div>
                
                {/* Room Navigation */}
                {currentRoom.connectedRooms.length > 0 && (
                  <div className="flex space-x-2">
                    {currentRoom.connectedRooms.map((roomId) => {
                      const connectedRoom = palace.spatialLayout.find(r => r.id === roomId);
                      return connectedRoom ? (
                        <button
                          key={roomId}
                          onClick={() => handleRoomTransition(roomId)}
                          className="px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-sm transition-colors"
                        >
                          → {connectedRoom.name}
                        </button>
                      ) : null;
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Cultural Artifacts Overlay */}
        {palace.culturalArtifacts.map((artifact) => (
          <button
            key={artifact.id}
            onClick={() => handleArtifactInteraction(artifact)}
            className="absolute w-12 h-12 bg-gradient-to-r from-gold-400 to-yellow-500 rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-all duration-200 shadow-lg animate-pulse"
            style={{
              left: `${artifact.position.x}%`,
              top: `${artifact.position.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <Sparkles className="w-5 h-5 text-white" />
          </button>
        ))}

        {/* Emotional State Indicator */}
        {currentEmotionalState && (
          <div className="absolute top-6 left-6">
            <div className="bg-black/60 backdrop-blur-sm rounded-xl p-3 text-white">
              <div className="flex items-center space-x-2">
                {(() => {
                  const EmotionIcon = getEmotionIcon(currentEmotionalState.emotion);
                  return <EmotionIcon className={`w-4 h-4 ${getEmotionColor(currentEmotionalState.emotion).replace('text-', 'text-white')}`} />;
                })()}
                <span className="text-sm font-medium capitalize">
                  {currentEmotionalState.emotion}
                </span>
                <div className="w-2 h-2 bg-white rounded-full opacity-60" />
              </div>
              <div className="text-xs text-white/80 mt-1">
                Intensity: {Math.round(currentEmotionalState.intensity * 100)}%
              </div>
            </div>
          </div>
        )}

        {/* Memory Path Visualization */}
        <div className="absolute top-6 right-6">
          <div className="bg-black/60 backdrop-blur-sm rounded-xl p-3 text-white">
            <div className="flex items-center space-x-2 mb-2">
              <Map className="w-4 h-4" />
              <span className="text-sm font-medium">Memory Journey</span>
            </div>
            <div className="text-xs text-white/80">
              {memoryPath.length} rooms explored • {exploredArtifacts.size} artifacts discovered
            </div>
          </div>
        </div>
      </div>

      {/* Selected Artifact Detail */}
      {selectedArtifact && (
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl border border-gray-100 animate-slide-up max-h-[50vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-gold-400 to-yellow-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedArtifact.name}</h3>
                  <p className="text-sm text-gray-600 capitalize">{selectedArtifact.type.replace('_', ' ')}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedArtifact(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Cultural Significance</h4>
                <p className="text-gray-700">{selectedArtifact.culturalSignificance}</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Memory Story</h4>
                <p className="text-gray-700">{selectedArtifact.memoryStory}</p>
              </div>

              {/* Cultural Education */}
              {selectedArtifact.culturalEducation.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Learn More</h4>
                  <div className="space-y-2">
                    {selectedArtifact.culturalEducation.map((education, index) => (
                      <div key={index} className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">{education}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Linked Products */}
              {selectedArtifact.linkedProducts.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Shop This Memory</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedArtifact.linkedProducts.slice(0, 4).map((productId, index) => (
                      <button
                        key={index}
                        onClick={() => handleShoppableMemoryClick(productId)}
                        className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg hover:from-purple-100 hover:to-blue-100 transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                        <div className="text-xs text-purple-800">Recreate Memory</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Interaction Options */}
              <div className="flex space-x-3">
                <button
                  onClick={() => handleMemoryContribution({
                    type: 'personal_memory',
                    content: `My connection to ${selectedArtifact.name}`,
                    position: selectedArtifact.position
                  })}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
                >
                  Add Your Memory (+15 tokens)
                </button>
                <button
                  onClick={() => setShowCulturalDialogue(true)}
                  className="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 transition-colors font-medium"
                >
                  Join Dialogue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="bg-black/90 backdrop-blur-xl p-6">
        <div className="flex items-center justify-between">
          {/* Memory Recording */}
          <button
            onClick={() => setIsRecordingMemory(!isRecordingMemory)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isRecordingMemory 
                ? 'bg-red-500 text-white' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>{isRecordingMemory ? 'Stop Recording' : 'Record Memory'}</span>
          </button>

          {/* Cultural Insights Counter */}
          <div className="flex items-center space-x-4 text-white">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-4 h-4" />
              <span className="text-sm">{culturalInsights.length} insights</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{Math.floor((Date.now() - visitStartTime) / 1000 / 60)}m</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
              <Bookmark className="w-5 h-5 text-white" />
            </button>
            <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
              <Maximize className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} />
    </div>
  );
};