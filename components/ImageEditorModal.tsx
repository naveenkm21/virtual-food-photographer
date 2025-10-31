
import React, { useState } from 'react';
import { Dish } from '../types';
import { Spinner } from './Spinner';

interface ImageEditorModalProps {
  dish: Dish | null;
  onClose: () => void;
  onSave: (dishId: string, newImageUrl: string) => void;
  editImage: (base64Image: string, prompt: string) => Promise<string>;
}

const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ dish, onClose, onSave, editImage }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!dish || !dish.imageUrl) return null;

  const handleEdit = async () => {
    if (!prompt || !dish.imageUrl) return;
    setIsLoading(true);
    setError(null);
    try {
      const newImageUrl = await editImage(dish.imageUrl, prompt);
      onSave(dish.id, newImageUrl);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
        onClose();
    }
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
        onClick={handleOverlayClick}
    >
      <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-1/2 flex-shrink-0">
          <img src={dish.imageUrl} alt={`Editing ${dish.name}`} className="w-full h-full object-cover" />
        </div>
        <div className="w-full md:w-1/2 p-6 flex flex-col">
          <h2 className="text-2xl font-bold text-white mb-2">Edit Photo</h2>
          <p className="text-gray-400 mb-4">Editing: <span className="font-semibold text-amber-400">{dish.name}</span></p>
          
          <div className="flex-grow flex flex-col">
            <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-300 mb-2">
              Describe your edit:
            </label>
            <textarea
              id="edit-prompt"
              rows={4}
              className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition duration-200"
              placeholder="e.g., Add a retro filter, make it black and white, add steam coming off the food..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
            />
             {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row-reverse gap-3">
            <button
              onClick={handleEdit}
              disabled={isLoading || !prompt}
              className="flex-1 flex items-center justify-center bg-amber-600 hover:bg-amber-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              {isLoading ? <><Spinner /> Applying Edit...</> : 'Apply Edit'}
            </button>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditorModal;
