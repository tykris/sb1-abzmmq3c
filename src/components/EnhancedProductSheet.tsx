import React, { useState } from 'react';
import { X, ShoppingBag, Heart, Share2, Star, ChevronLeft, ChevronRight, Package, Truck, Shield } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';
import SizeSelector, { SizeOption } from './SizeSelector';
import ColorSelector, { ColorOption } from './ColorSelector';

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  description?: string;
  images: string[];
  sizes?: SizeOption[];
  colors?: ColorOption[];
  stockLevel: number;
  rating?: number;
  reviewCount?: number;
  creatorNotes?: string;
  features?: string[];
  shippingInfo?: string;
}

interface EnhancedProductSheetProps {
  product: ProductItem;
  onClose: () => void;
  onAddToCart: (product: ProductItem, size?: string, color?: string) => void;
  onBuyNow?: (product: ProductItem, size?: string, color?: string) => void;
}

const EnhancedProductSheet: React.FC<EnhancedProductSheetProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow
}) => {
  const [selectedSize, setSelectedSize] = useState<string>();
  const [selectedColor, setSelectedColor] = useState<string>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (product.colors && !selectedColor) {
      alert('Please select a color');
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (product.colors && !selectedColor) {
      alert('Please select a color');
      return;
    }
    onBuyNow?.(product, selectedSize, selectedColor);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{product.brand}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-6 p-6">
            {/* Image Carousel */}
            <div>
              <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5 text-white" />
                    </button>

                    {/* Dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {product.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Stock Badge */}
                {product.stockLevel <= 5 && product.stockLevel > 0 && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-sm font-medium rounded-full">
                    Only {product.stockLevel} left
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(0, 4).map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        idx === currentImageIndex ? 'border-blue-600' : 'border-gray-200'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>

                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating!)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                )}

                <p className="text-3xl font-bold text-gray-900">${product.price}</p>
              </div>

              {product.description && (
                <p className="text-gray-600">{product.description}</p>
              )}

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <SizeSelector
                  sizes={product.sizes}
                  selectedSize={selectedSize}
                  onSelect={setSelectedSize}
                />
              )}

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <ColorSelector
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onSelect={setSelectedColor}
                />
              )}

              {/* Creator Notes */}
              {product.creatorNotes && (
                <Card padding="sm" className="bg-blue-50 border-blue-200">
                  <p className="text-sm font-medium text-blue-900 mb-1">Creator Notes</p>
                  <p className="text-sm text-blue-800">{product.creatorNotes}</p>
                </Card>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div>
                  <p className="font-medium text-gray-900 mb-2">Key Features</p>
                  <ul className="space-y-1">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-green-600 mt-0.5">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Shipping Info */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                  <Truck className="w-5 h-5 text-gray-600 mb-1" />
                  <span className="text-xs text-gray-600">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                  <Package className="w-5 h-5 text-gray-600 mb-1" />
                  <span className="text-xs text-gray-600">Easy Returns</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-lg">
                  <Shield className="w-5 h-5 text-gray-600 mb-1" />
                  <span className="text-xs text-gray-600">Secure Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex gap-3">
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`p-3 rounded-lg border-2 transition-colors ${
                isFavorited
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-gray-300 hover:border-gray-400 text-gray-600'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-600' : ''}`} />
            </button>

            <button className="p-3 rounded-lg border-2 border-gray-300 hover:border-gray-400 text-gray-600 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleAddToCart}
              className="flex-1"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            <Button
              variant="primary"
              size="lg"
              onClick={handleBuyNow}
              className="flex-1"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedProductSheet;
