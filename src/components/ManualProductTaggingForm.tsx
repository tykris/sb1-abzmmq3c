import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Receipt, Package, X, Upload, Camera, Sparkles, Check, AlertCircle, Tag, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface PurchaseReceiptItem {
  id: string;
  productName: string;
  brand: string;
  price: number;
  currency: string;
  size?: string;
  color?: string;
  imageUrl?: string;
  orderDate: Date;
  orderId: string;
  skuId?: string;
  merchantDomain: string;
  receiptRef?: string;
}

interface CatalogMatch {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  imageUrl: string;
  skuId: string;
  availability: 'in_stock' | 'limited' | 'out_of_stock';
  matchConfidence: number;
  brandId?: string;
}

interface ManualTagData {
  id: string;
  name: string;
  brand: string;
  price?: number;
  currency?: string;
  productUrl?: string;
  imageUrl?: string;
  position: { x: number; y: number };
  skuId?: string;
  catalogMatch?: boolean;
  source: 'manual' | 'receipt' | 'catalog';
  confidence: number;
  receiptRef?: string;
  brandId?: string;
}

interface ManualProductTaggingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTag: (tagData: ManualTagData) => void;
  position: { x: number; y: number };
  mediaUrl: string;
  mediaType: 'video' | 'image';
}

export const ManualProductTaggingForm: React.FC<ManualProductTaggingFormProps> = ({
  isOpen,
  onClose,
  onAddTag,
  position,
  mediaUrl,
  mediaType
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [productName, setProductName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [productUrl, setProductUrl] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isValidatingUrl, setIsValidatingUrl] = useState(false);
  const [urlValidation, setUrlValidation] = useState<{ isValid: boolean; catalogMatch?: boolean; skuId?: string } | null>(null);
  
  const [purchaseReceiptItems, setPurchaseReceiptItems] = useState<PurchaseReceiptItem[]>([]);
  const [catalogMatches, setCatalogMatches] = useState<CatalogMatch[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState<PurchaseReceiptItem | CatalogMatch | null>(null);

  const { state } = useAppContext();

  useEffect(() => {
    if (searchQuery.length > 2) {
      const debounceTimer = setTimeout(() => {
        searchPurchaseReceipts();
        searchCatalog();
      }, 300);
      return () => clearTimeout(debounceTimer);
    } else {
      setPurchaseReceiptItems([]);
      setCatalogMatches([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (productUrl) {
      validateProductUrl();
    }
  }, [productUrl]);

  const searchPurchaseReceipts = async () => {
    setIsSearching(true);
    
    // Simulate searching user's purchase history
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const mockReceiptItems: PurchaseReceiptItem[] = [
      {
        id: 'receipt_1',
        productName: 'Minimalist Gold Chain Necklace',
        brand: 'Mejuri',
        price: 280,
        currency: 'USD',
        size: 'One Size',
        color: 'Gold',
        imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        orderDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        orderId: 'ORD-2024-001',
        skuId: 'mejuri_chain_001',
        merchantDomain: 'mejuri.com',
        receiptRef: 'RCP-2024-001'
      },
      {
        id: 'receipt_2',
        productName: 'Linen Wide-Leg Pants',
        brand: 'Jacquemus',
        price: 420,
        currency: 'USD',
        size: 'M',
        color: 'White',
        imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        orderDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        orderId: 'ORD-2024-002',
        skuId: 'jacquemus_pants_001',
        merchantDomain: 'jacquemus.com',
        receiptRef: 'RCP-2024-002'
      }
    ].filter(item => 
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setPurchaseReceiptItems(mockReceiptItems);
    setIsSearching(false);
  };

  const searchCatalog = async () => {
    // Simulate catalog search
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const mockCatalogItems: CatalogMatch[] = [
      {
        id: 'catalog_1',
        name: 'Classic Gold Chain Necklace',
        brand: 'Mejuri',
        price: 280,
        currency: 'USD',
        imageUrl: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg',
        skuId: 'mejuri_chain_classic',
        availability: 'in_stock',
        matchConfidence: 0.94,
        brandId: 'brand_mejuri'
      },
      {
        id: 'catalog_2',
        name: 'Minimalist Linen Pants',
        brand: 'COS',
        price: 180,
        currency: 'USD',
        imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
        skuId: 'cos_linen_pants',
        availability: 'in_stock',
        matchConfidence: 0.87,
        brandId: 'brand_cos'
      }
    ].filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setCatalogMatches(mockCatalogItems);
  };

  const validateProductUrl = async () => {
    if (!productUrl.startsWith('http')) return;
    
    setIsValidatingUrl(true);
    
    // Simulate URL validation and catalog matching
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation - 30% chance of catalog match
    const hasCatalogMatch = Math.random() < 0.3;
    
    setUrlValidation({
      isValid: true,
      catalogMatch: hasCatalogMatch,
      skuId: hasCatalogMatch ? `sku_${Date.now()}` : undefined
    });
    
    if (hasCatalogMatch) {
      // Auto-fill form with catalog data
      setProductName('Matched Product Name');
      setBrand('Matched Brand');
      setPrice('150');
    }
    
    setIsValidatingUrl(false);
  };

  const handleSuggestionSelect = (suggestion: PurchaseReceiptItem | CatalogMatch) => {
    setSelectedSuggestion(suggestion);
    
    if ('orderDate' in suggestion) {
      // Purchase receipt item
      setProductName(suggestion.productName);
      setBrand(suggestion.brand);
      setPrice(suggestion.price.toString());
      setCurrency(suggestion.currency);
      setUploadedImage(suggestion.imageUrl || null);
    } else {
      // Catalog match
      setProductName(suggestion.name);
      setBrand(suggestion.brand);
      setPrice(suggestion.price.toString());
      setCurrency(suggestion.currency);
      setUploadedImage(suggestion.imageUrl);
    }
    
    setSearchQuery('');
    setPurchaseReceiptItems([]);
    setCatalogMatches([]);
  };

  const handleSubmit = () => {
    if (!productName.trim()) return;

    // Determine provenance based on selection
    let provenance: 'creator_tagged_with_suggestion' | 'creator_tagged_freeform';
    if (selectedSuggestion) {
      provenance = 'creator_tagged_with_suggestion';
    } else {
      provenance = 'creator_tagged_freeform';
    }

    // Create comprehensive Tag_Object
    const tagObject = {
      POVNode_ID: `pov_node_${Date.now()}`,
      Tag_ID: `manual_tag_${Date.now()}`,
      Type: 'manual' as const,
      Provenance: provenance,
      SKU_ID: urlValidation?.skuId || (selectedSuggestion && 'skuId' in selectedSuggestion ? selectedSuggestion.skuId : undefined),
      URL: productUrl || undefined,
      ProductName: productName,
      Brand_ID: selectedSuggestion ? `brand_${brand.toLowerCase().replace(/\s+/g, '_')}` : undefined,
      Price: {
        value: price ? parseFloat(price) : 0,
        currency: currency || 'USD'
      },
      Image_URL: uploadedImage || (selectedSuggestion && 'imageUrl' in selectedSuggestion ? selectedSuggestion.imageUrl : undefined),
      Confidence: selectedSuggestion ? 0.95 : 0.75,
      Creator_ID: 'demo-user', // Would come from context
      Timestamp: Date.now(),
      Receipt_Ref: selectedSuggestion && 'orderDate' in selectedSuggestion ? selectedSuggestion.receiptRef || selectedSuggestion.orderId : undefined
    };

    const tagData: ManualTagData = {
      id: `manual_tag_${Date.now()}`,
      name: productName,
      brand: brand || 'Unknown Brand',
      price: price ? parseFloat(price) : undefined,
      currency: currency || 'USD',
      productUrl: productUrl || undefined,
      imageUrl: uploadedImage || undefined,
      position,
      skuId: urlValidation?.skuId || (selectedSuggestion && 'skuId' in selectedSuggestion ? selectedSuggestion.skuId : undefined),
      catalogMatch: urlValidation?.catalogMatch || false,
      source: selectedSuggestion ? ('orderDate' in selectedSuggestion ? 'receipt' : 'catalog') : 'manual',
      confidence: selectedSuggestion ? 0.95 : 0.75,
      receiptRef: selectedSuggestion && 'orderDate' in selectedSuggestion ? selectedSuggestion.receiptRef || selectedSuggestion.orderId : undefined,
      brandId: selectedSuggestion ? `brand_${brand.toLowerCase().replace(/\s+/g, '_')}` : undefined
    };

    // Store Tag_Object for backend processing
    console.log('Storing Tag_Object:', tagObject);
    
    // Store in localStorage for demo (would be backend API in production)
    const existingTags = JSON.parse(localStorage.getItem('manual_tags') || '[]');
    existingTags.push(tagObject);
    localStorage.setItem('manual_tags', JSON.stringify(existingTags));

    onAddTag(tagData);
    
    // Reset form
    setProductName('');
    setBrand('');
    setPrice('');
    setProductUrl('');
    setUploadedImage(null);
    setSelectedSuggestion(null);
    setUrlValidation(null);
    onClose();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center p-4 z-50">
      <div className="bg-white rounded-t-3xl shadow-2xl w-full max-w-md max-h-[85vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Tag className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Add Product Tag</h2>
              <p className="text-sm text-gray-600">Make your POV shoppable</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Smart Search Bar */}
        <div className="p-6 border-b border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Your Purchases or Catalog
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand, product name, or paste URL..."
              className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {isSearching && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <Sparkles className="h-5 w-5 text-purple-500 animate-spin" />
              </div>
            )}
          </div>

          {/* Privacy Notice */}
          <div className="mt-2 p-2 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
              </div>
              <span className="text-xs text-blue-700">
                Only you can see your purchase history. Tags shared publicly won't expose receipts.
              </span>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        {(purchaseReceiptItems.length > 0 || catalogMatches.length > 0) && (
          <div className="p-6 border-b border-gray-200 max-h-64 overflow-y-auto">
            {/* Purchased by You */}
            {purchaseReceiptItems.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Receipt className="w-4 h-4 text-green-600" />
                  <h4 className="font-semibold text-green-900">Purchased by You</h4>
                  <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  {purchaseReceiptItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSuggestionSelect(item)}
                      className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200"
                    >
                      <img
                        src={item.imageUrl || 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg'}
                        alt={item.productName}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 text-left">
                        <div className="font-medium text-gray-900">{item.productName}</div>
                        <div className="text-sm text-gray-600">{item.brand}</div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>${item.price}</span>
                          <span>•</span>
                          <span>{item.orderDate.toLocaleDateString()}</span>
                          <div className="flex items-center space-x-1">
                            <Receipt className="w-3 h-3" />
                            <span>Receipt</span>
                          </div>
                        </div>
                      </div>
                      <Check className="w-5 h-5 text-green-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Catalog Matches */}
            {catalogMatches.length > 0 && (
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Package className="w-4 h-4 text-blue-600" />
                  <h4 className="font-semibold text-blue-900">Catalog Matches</h4>
                </div>
                <div className="space-y-2">
                  {catalogMatches.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSuggestionSelect(item)}
                      className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 text-left">
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-600">{item.brand}</div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>${item.price}</span>
                          <span>•</span>
                          <span className={`px-2 py-1 rounded-full ${
                            item.availability === 'in_stock' ? 'bg-green-100 text-green-700' :
                            item.availability === 'limited' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {item.availability.replace('_', ' ')}
                          </span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3" />
                            <span>{Math.round(item.matchConfidence * 100)}% match</span>
                          </div>
                        </div>
                      </div>
                      <Check className="w-5 h-5 text-blue-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Manual Form Fields */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Enter brand name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex space-x-3">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Price (optional)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="w-20">
              <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Link/URL</label>
            <div className="relative">
              <input
                type="url"
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                placeholder="Paste merchant link or FinePOSEY SKU"
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {isValidatingUrl && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <Sparkles className="h-4 w-4 text-purple-500 animate-spin" />
                </div>
              )}
              {urlValidation && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  {urlValidation.catalogMatch ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                </div>
              )}
            </div>
            {urlValidation && (
              <div className={`mt-1 text-xs ${urlValidation.catalogMatch ? 'text-green-600' : 'text-yellow-600'}`}>
                {urlValidation.catalogMatch ? 
                  '✓ Catalog match found - Clone Commerce™ enabled' : 
                  '⚠ External link - will open in secure webview'
                }
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Image (optional)</label>
            <div className="flex items-center space-x-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">Upload Image</span>
              </label>
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Product preview"
                  className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!productName.trim()}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              Add Tag
            </button>
          </div>
          
          {selectedSuggestion && (
            <div className="mt-3 p-2 bg-green-50 rounded-lg">
              <div className="text-xs text-green-700 text-center">
                {'orderDate' in selectedSuggestion ? 
                  '✓ Using your purchase data • Training Wardrobe AI™' :
                  '✓ Catalog match • Clone Commerce™ enabled'
                }
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};