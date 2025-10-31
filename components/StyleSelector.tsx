
import React from 'react';
import { ImageStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: ImageStyle;
  setSelectedStyle: (style: ImageStyle) => void;
  disabled: boolean;
}

const styles = [
  { id: ImageStyle.BRIGHT_MODERN, name: 'Bright & Modern', description: 'Clean, minimalist shots with vibrant colors.' },
  { id: ImageStyle.RUSTIC_DARK, name: 'Rustic & Dark', description: 'Moody, cinematic photos with dramatic lighting.' },
  { id: ImageStyle.SOCIAL_MEDIA, name: 'Social Media', description: 'Trendy, top-down flat lay images.' },
];

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, setSelectedStyle, disabled }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-lg font-medium text-gray-300 mb-4">
        2. Choose a Photography Style
      </h2>
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${disabled ? 'opacity-50' : ''}`}>
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => setSelectedStyle(style.id)}
            disabled={disabled}
            className={`p-4 border-2 rounded-lg text-left transition duration-300 transform hover:-translate-y-1 ${
              selectedStyle === style.id ? 'bg-amber-600 border-amber-500 shadow-lg' : 'bg-gray-800 border-gray-600 hover:border-amber-500'
            }`}
          >
            <h3 className="font-bold text-white">{style.name}</h3>
            <p className="text-sm text-gray-300 mt-1">{style.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;
