import React from 'react';
import { Check } from 'lucide-react';

export interface SizeOption {
  value: string;
  label: string;
  inStock: boolean;
  stockLevel?: number;
}

interface SizeSelectorProps {
  sizes: SizeOption[];
  selectedSize?: string;
  onSelect: (size: string) => void;
  className?: string;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selectedSize,
  onSelect,
  className = ''
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Select Size
      </label>
      <div className="grid grid-cols-4 gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size.value;
          const isLowStock = size.stockLevel !== undefined && size.stockLevel > 0 && size.stockLevel <= 3;

          return (
            <button
              key={size.value}
              onClick={() => size.inStock && onSelect(size.value)}
              disabled={!size.inStock}
              className={`
                relative px-4 py-3 rounded-lg border-2 font-medium text-sm transition-all
                ${isSelected
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : size.inStock
                  ? 'border-gray-300 hover:border-gray-400 text-gray-900'
                  : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {size.label}

              {isSelected && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}

              {!size.inStock && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gray-400 rotate-45 transform" />
                </div>
              )}

              {isLowStock && size.inStock && (
                <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                  {size.stockLevel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selectedSize && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 text-green-600" />
          <span className="text-gray-700">
            Size {sizes.find(s => s.value === selectedSize)?.label} selected
          </span>
        </div>
      )}
    </div>
  );
};

export default SizeSelector;
