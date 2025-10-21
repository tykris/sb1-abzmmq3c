import React, { useState } from 'react';
import { Palette, Plus, Check, X, Trash } from 'lucide-react';

interface Props {
  onSelectColor: (color: string) => void;
  selectedColors: string[];
  onRemoveColor: (color: string) => void;
  onSavePalette?: (name: string, colors: string[]) => void;
}

const ColorPalette: React.FC<Props> = ({ 
  onSelectColor, 
  selectedColors, 
  onRemoveColor,
  onSavePalette
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [customColor, setCustomColor] = useState('#ff3998');
  const [paletteName, setPaletteName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const predefinedColors = [
    '#ff3998', // Pink
    '#8a3ffc', // Purple
    '#00c9ff', // Blue
    '#ff8a00', // Orange
    '#00d68f', // Green
    '#ff0000', // Red
    '#ffff00', // Yellow
    '#ffffff', // White
    '#000000', // Black
  ];

  const colorSchemes = [
    { name: 'Monochrome', colors: ['#000000', '#333333', '#666666', '#999999', '#CCCCCC', '#FFFFFF'] },
    { name: 'Pastel', colors: ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF'] },
    { name: 'Jewel Tones', colors: ['#800080', '#008080', '#800000', '#808000', '#000080'] },
    { name: 'Earth Tones', colors: ['#8B4513', '#556B2F', '#8B7355', '#A0522D', '#6B8E23'] }
  ];

  const handleSavePalette = () => {
    if (paletteName.trim() && selectedColors.length > 0 && onSavePalette) {
      onSavePalette(paletteName, selectedColors);
      setPaletteName('');
      setShowSaveDialog(false);
    }
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-medium flex items-center">
          <Palette className="h-5 w-5 text-blue-500 mr-2" />
          Color Palette
        </h3>
        {selectedColors.length > 0 && (
          <button
            onClick={() => setShowSaveDialog(true)}
            className="text-blue-500 hover:text-blue-400 text-sm"
          >
            Save Palette
          </button>
        )}
      </div>

      {/* Selected Colors */}
      <div className="mb-6">
        <div className="flex items-center flex-wrap gap-2">
          {selectedColors.map(color => (
            <div key={color} className="relative group">
              <div
                className="w-10 h-10 rounded-full cursor-pointer"
                style={{ backgroundColor: color }}
              />
              <button
                onClick={() => onRemoveColor(color)}
                className="absolute -top-1 -right-1 bg-gray-800 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3 text-white" />
              </button>
            </div>
          ))}
          <button
            onClick={() => setShowColorPicker(true)}
            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
          >
            <Plus className="h-5 w-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Color Picker */}
      {showColorPicker && (
        <div className="mb-6 bg-gray-800/50 backdrop-blur-lg rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white font-medium">Select Color</h4>
            <button
              onClick={() => setShowColorPicker(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {predefinedColors.map(color => (
              <button
                key={color}
                onClick={() => {
                  onSelectColor(color);
                  setShowColorPicker(false);
                }}
                className="w-8 h-8 rounded-full transition-transform hover:scale-110"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="color"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
            />
            <input
              type="text"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => {
                onSelectColor(customColor);
                setShowColorPicker(false);
              }}
              className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600 transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}

      {/* Color Schemes */}
      <div>
        <h4 className="text-white font-medium mb-4">Color Schemes</h4>
        <div className="space-y-4">
          {colorSchemes.map(scheme => (
            <div
              key={scheme.name}
              className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-colors"
              onClick={() => {
                scheme.colors.forEach(color => onSelectColor(color));
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-white">{scheme.name}</span>
                <button className="text-blue-500 hover:text-blue-400">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="flex space-x-2">
                {scheme.colors.map((color, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save Palette Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-white font-medium mb-4">Save Color Palette</h3>
            <div className="mb-4">
              <label className="block text-gray-400 text-sm mb-2">Palette Name</label>
              <input
                type="text"
                value={paletteName}
                onChange={(e) => setPaletteName(e.target.value)}
                className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter palette name"
              />
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedColors.map(color => (
                <div
                  key={color}
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg py-3 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePalette}
                disabled={!paletteName.trim() || selectedColors.length === 0}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Palette
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorPalette;