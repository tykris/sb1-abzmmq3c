import React, { useState, useEffect } from 'react';
import { Tag, MapPin, Users, Eye, EyeOff, Crown, Sparkles, Save, X, Shirt, Globe, Clock, Plus, ShoppingBag } from 'lucide-react';
import { useCollaborativePOV } from '../hooks/useCollaborativePOV';
import { useWardrobe } from '../hooks/useWardrobe';
import { WardrobeAITagging } from './WardrobeAITagging';

interface POVPostEditorProps {
  povData: any;
  isOpen: boolean;
  onClose: () => void;
  onPublish: (publishData: any) => void;
}

export const POVPostEditor: React.FC<POVPostEditorProps> = ({
  povData,
  isOpen,
  onClose,
  onPublish
}) => {
  const [caption, setCaption] = useState('');
  const [selectedOutfits, setSelectedOutfits] = useState<string[]>(povData.detectedOutfits || []);
  const [privacy, setPrivacy] = useState<'public' | 'followers' | 'clique'>('public');
  const [selectedClique, setSelectedClique] = useState<string>('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [showOutfitTagger, setShowOutfitTagger] = useState(false);
  const [manualTags, setManualTags] = useState<any[]>([]);
  const [showManualTagging, setShowManualTagging] = useState(false);

  const { addSegmentToChain } = useCollaborativePOV();
  const { items: wardrobeItems } = useWardrobe();

  // Auto-generate caption based on scene analysis
  useEffect(() => {
    if (povData.sceneAnalysis && !caption) {
      const autoCaption = povData.isChainStarter 
        ? `POV Chain: ${povData.sceneAnalysis.location} - ${povData.culturalContext}`
        : `POV: ${povData.sceneAnalysis.location}`;
      setCaption(autoCaption);
    }
  }, [povData]);

  const handleOutfitToggle = (outfit: string) => {
    setSelectedOutfits(prev => 
      prev.includes(outfit)
        ? prev.filter(o => o !== outfit)
        : [...prev, outfit]
    );
  };

  const handleAddManualTag = (tagData: any) => {
    setManualTags(prev => [...prev, tagData]);
    setShowManualTagging(false);
    
    // Track manual tagging for Wardrobe AI™ training
    console.log('Manual tag added for AI training:', {
      tagId: tagData.id,
      provenance: tagData.provenance,
      confidence: tagData.confidence,
      hasReceiptRef: !!tagData.receiptRef,
      hasCatalogMatch: !!tagData.skuId
    });
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    
    try {
      const publishData = {
        ...povData,
        caption,
        selectedOutfits,
        manualTags,
        privacy,
        selectedClique: privacy === 'clique' ? selectedClique : null,
        metadata: {
          geo: povData.location,
          timestamp: povData.timestamp,
          styleNodes: selectedOutfits,
          facePinVerified: povData.facePinVerified,
          culturalContext: povData.culturalContext,
          sceneAnalysis: povData.sceneAnalysis
        }
      };

      // If part of POV chain, add as segment
      if (povData.isChainStarter && povData.chainId) {
        await addSegmentToChain(povData.chainId, {
          creatorId: 'demo-user',
          creatorName: 'Demo User',
          creatorAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
          mediaUrl: povData.mediaUrl,
          mediaType: povData.mediaType,
          duration: povData.duration,
          caption,
          timestamp: povData.timestamp,
          location: povData.location,
          facePinVerified: povData.facePinVerified,
          authenticityScore: 0.95,
          culturalElements: povData.sceneAnalysis?.detectedElements || [],
          moodTags: ['excited', 'anticipation'],
          outfitTags: selectedOutfits,
          shoppableItems: selectedOutfits.map((outfit, index) => ({
            id: `item_${index}`,
            name: outfit.replace('-', ' '),
            brand: 'Dior',
            price: Math.floor(Math.random() * 500) + 200,
            currency: 'USD' as const,
            imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
            affiliateLink: `https://shop.dior.com/${outfit}`,
            cloneEnabled: true,
            timestamp: Math.floor(Math.random() * povData.duration)
          })),
          cloneCount: 0
        });
      }

      onPublish(publishData);
    } catch (error) {
      console.error('Failed to publish POV:', error);
    } finally {
      setIsPublishing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-4 z-50">
      <div className="bg-white rounded-t-3xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Eye className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {povData.isChainStarter ? 'POV Chain Segment' : 'POV Highlight'}
              </h2>
              <p className="text-sm text-gray-600">Add details and publish</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Preview */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative rounded-xl overflow-hidden">
            <video
              src={povData.mediaUrl}
              className="w-full aspect-[9/16] object-cover"
              controls
              muted
            />
            
            {/* Manual Tagging Overlay */}
            {showManualTagging && (
              <div className="absolute inset-0">
                <WardrobeAITagging
                  mediaUrl={povData.mediaUrl}
                  mediaType={povData.mediaType}
                  tags={manualTags}
                  isCreator={true}
                  onCloneItem={() => {}}
                  onShopItem={() => {}}
                  onAddManualTag={handleAddManualTag}
                />
              </div>
            )}
            
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2">
                <div className="text-white text-sm font-medium">
                  {formatTime(povData.duration)} • {povData.location}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Caption */}
        <div className="p-6 border-b border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">Caption</label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Share your POV..."
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Outfit Tagging */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-700">Tag Products</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowManualTagging(!showManualTagging)}
                className="flex items-center space-x-1 bg-purple-100 hover:bg-purple-200 text-purple-700 px-3 py-2 rounded-lg transition-colors text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Manually</span>
              </button>
              <button
                onClick={() => setShowOutfitTagger(!showOutfitTagger)}
                className="text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                {showOutfitTagger ? 'Hide' : 'Show'} AI Tags
              </button>
            </div>
          </div>
          
          {/* AI Detected Outfits */}
          {selectedOutfits.length > 0 && showOutfitTagger && (
            <div className="flex flex-wrap gap-2 mb-3">
              <div className="w-full text-xs font-medium text-gray-700 mb-2">Wardrobe AI™ Detected:</div>
              {selectedOutfits.map((outfit) => (
                <span
                  key={outfit}
                  className="inline-flex items-center space-x-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                >
                  <Shirt className="w-3 h-3" />
                  <span>{outfit.replace('-', ' ')}</span>
                  <button
                    onClick={() => handleOutfitToggle(outfit)}
                    className="hover:text-purple-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Manual Tags */}
          {manualTags.length > 0 && (
            <div className="mb-3">
              <div className="text-xs font-medium text-gray-700 mb-2">Manually Added:</div>
              <div className="flex flex-wrap gap-2">
                {manualTags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    <Tag className="w-3 h-3" />
                    <span>{tag.name}</span>
                    {tag.catalogMatch && (
                      <Sparkles className="w-3 h-3 text-green-600" />
                    )}
                    <button
                      onClick={() => setManualTags(prev => prev.filter(t => t.id !== tag.id))}
                      className="hover:text-green-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {showOutfitTagger && (
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm font-medium text-gray-700 mb-2">Wardrobe AI™ Detected:</div>
              <div className="flex flex-wrap gap-2">
                {povData.detectedOutfits?.map((outfit: string) => (
                  <button
                    key={outfit}
                    onClick={() => handleOutfitToggle(outfit)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedOutfits.includes(outfit)
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {outfit.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty State for No Products */}
          {selectedOutfits.length === 0 && manualTags.length === 0 && (
            <div className="text-center py-6 bg-gray-50 rounded-lg">
              <ShoppingBag className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-3">
                No products tagged yet. Add products to make this POV shoppable.
              </p>
              <button
                onClick={() => setShowManualTagging(true)}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
              >
                Add First Product
              </button>
            </div>
          )}
        </div>

        {/* Privacy Settings */}
        <div className="p-6 border-b border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-3">Privacy</label>
          <div className="space-y-2">
            {[
              { id: 'public', label: 'Public', description: 'Everyone can see', icon: Globe },
              { id: 'followers', label: 'Followers', description: 'Only your followers', icon: Users },
              { id: 'clique', label: 'Clique+™', description: 'Exclusive group access', icon: Crown }
            ].map(({ id, label, description, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPrivacy(id as typeof privacy)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-colors ${
                  privacy === id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className={`w-5 h-5 ${
                  privacy === id ? 'text-purple-600' : 'text-gray-500'
                }`} />
                <div className="flex-1 text-left">
                  <div className={`font-medium ${
                    privacy === id ? 'text-purple-900' : 'text-gray-900'
                  }`}>
                    {label}
                  </div>
                  <div className={`text-sm ${
                    privacy === id ? 'text-purple-700' : 'text-gray-600'
                  }`}>
                    {description}
                  </div>
                </div>
                {privacy === id && (
                  <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Clique Selection */}
          {privacy === 'clique' && (
            <div className="mt-3">
              <select
                value={selectedClique}
                onChange={(e) => setSelectedClique(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Clique</option>
                <option value="fashion_insiders">Fashion Insiders</option>
                <option value="luxury_collective">Luxury Collective</option>
                <option value="cultural_curators">Cultural Curators</option>
              </select>
            </div>
          )}
        </div>

        {/* POV Chain Info */}
        {povData.isChainStarter && povData.chainData && (
          <div className="p-6 border-b border-gray-200">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-purple-900">POV Chain Active</span>
              </div>
              <div className="text-sm text-purple-800 mb-2">{povData.chainData.title}</div>
              <div className="text-xs text-purple-700">
                This POV will be added as the first segment in your chain
              </div>
            </div>
          </div>
        )}

        {/* Metadata Preview */}
        <div className="p-6 border-b border-gray-200">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Auto-Monetization Setup</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{povData.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{formatTime(povData.duration)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-green-500" />
                <span className="text-gray-700">Verified for licensing</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4 text-purple-500" />
                <span className="text-gray-700">{selectedOutfits.length} items auto-tagged for shopping</span>
              </div>
              {povData.culturalContext && (
                <div className="flex items-start space-x-2">
                  <Globe className="w-4 h-4 text-blue-500 mt-0.5" />
                  <span className="text-gray-700">{povData.culturalContext}</span>
                </div>
              )}
              <div className="mt-3 pt-2 border-t border-gray-200">
                <div className="text-xs text-gray-500">
                  ✓ Frictionless shopping enabled • ✓ Creator monetization active • ✓ Cultural licensing ready
                </div>
                {manualTags.length > 0 && (
                  <div className="text-xs text-blue-600 mt-1">
                    ✓ {manualTags.length} manual tags added • Training Wardrobe AI™
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Publish Button */}
        <div className="p-6">
          <button
            onClick={handlePublish}
            disabled={!caption.trim() || isPublishing}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center space-x-2"
          >
            {isPublishing ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>Publishing...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>
                  {povData.isChainStarter ? 'Publish Chain Segment' : 'Publish POV'}
                </span>
              </>
            )}
          </button>

          {/* Platform Integration Status */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 text-center mb-2">Platform Integration Status:</div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-purple-50 rounded-lg p-2 text-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mx-auto mb-1"></div>
                <div className="text-xs font-medium text-purple-800">TasteGraph™</div>
                <div className="text-xs text-purple-700">Style Nodes Active</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-2 text-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mb-1"></div>
                <div className="text-xs font-medium text-blue-800">Clone Tree™</div>
                <div className="text-xs text-blue-700">Node Created</div>
              </div>
              <div className="bg-green-50 rounded-lg p-2 text-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mb-1"></div>
                <div className="text-xs font-medium text-green-800">LOOP™ Memory</div>
                <div className="text-xs text-green-700">Metadata Indexed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}