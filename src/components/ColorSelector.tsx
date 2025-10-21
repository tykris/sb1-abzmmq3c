import React from 'react';
import { Check } from 'lucide-react';

export interface ColorOption {
  name: string;
  hex: string;
  inStock: boolean;
  imageUrl?: string;
}

interface ColorSelectorProps {
  colors: ColorOption[];
  selectedColor?: string;
  onSelect: (colorName: string) => void;
  className?: string;
  showImages?: boolean;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors,
  selectedColor,
  onSelect,
  className = '',
  showImages = false
}) => {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Select Color
      </label>

      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;

          return (
            <button
              key={color.name}
              onClick={() => color.inStock && onSelect(color.name)}
              disabled={!color.inStock}
              className={`
                relative group transition-all
                ${!color.inStock && 'opacity-50 cursor-not-allowed'}
              `}
              title={color.name}
            >
              <div
                className={`
                  w-12 h-12 rounded-lg border-2 transition-all
                  ${isSelected
                    ? 'border-blue-600 ring-2 ring-blue-200'
                    : color.inStock
                    ? 'border-gray-300 hover:border-gray-400'
                    : 'border-gray-200'
                  }
                `}
                style={{
                  backgroundColor: showImages && color.imageUrl ? 'transparent' : color.hex
                }}
              >
                {showImages && color.imageUrl && (
                  <img
                    src={color.imageUrl}
                    alt={color.name}
                    className="w-full h-full object-cover rounded-md"
                  />
                )}

                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}

                {!color.inStock && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-0.5 bg-gray-400 rotate-45 transform" />
                  </div>
                )}
              </div>

              <span className={`
                block text-xs text-center mt-1 font-medium
                ${isSelected ? 'text-blue-600' : 'text-gray-700'}
              `}>
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {selectedColor && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          <div
            className="w-4 h-4 rounded border border-gray-300"
            style={{ backgroundColor: colors.find(c => c.name === selectedColor)?.hex }}
          />
          <span className="text-gray-700">
            {selectedColor} selected
          </span>
        </div>
      )}
    </div>
  );
};

export default ColorSelector;
