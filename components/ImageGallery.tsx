
import React from 'react';
import { Dish } from '../types';
import { Spinner } from './Spinner';

interface ImageGalleryProps {
  dishes: Dish[];
  onGenerate: () => void;
  onEdit: (dish: Dish) => void;
  isGenerating: boolean;
  canGenerate: boolean;
}

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);

const ImageCard: React.FC<{ dish: Dish; onEdit: (dish: Dish) => void; }> = ({ dish, onEdit }) => {
    return (
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl group">
            <div className="relative aspect-w-4 aspect-h-3 bg-gray-700">
                {dish.isGenerating && (
                    <div className="absolute inset-0 flex items-center justify-center flex-col bg-black bg-opacity-50 z-10">
                        <Spinner />
                        <span className="text-white mt-2">Generating...</span>
                    </div>
                )}
                {dish.imageUrl ? (
                    <img src={dish.imageUrl} alt={dish.name} className="object-cover w-full h-full" />
                ) : (
                    <div className="flex items-center justify-center w-full h-full text-gray-500">
                        <span>Awaiting Photo...</span>
                    </div>
                )}
                {dish.imageUrl && (
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center z-20">
                        <button 
                            onClick={() => onEdit(dish)}
                            className="opacity-0 group-hover:opacity-100 flex items-center bg-white text-gray-900 font-semibold py-2 px-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                        >
                            <EditIcon />
                            Edit Photo
                        </button>
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg text-white">{dish.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{dish.description}</p>
            </div>
        </div>
    );
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ dishes, onGenerate, onEdit, isGenerating, canGenerate }) => {
  if (dishes.length === 0) {
    return null;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h2 className="text-lg font-medium text-gray-300 mb-4 sm:mb-0">
                3. Your Generated Photoshoot
            </h2>
            <button
                onClick={onGenerate}
                disabled={isGenerating || !canGenerate}
                className="w-full sm:w-auto flex items-center justify-center bg-green-600 hover:bg-green-700 disabled:bg-gray-500 text-white font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
            >
                {isGenerating ? <><Spinner /> Generating...</> : 'Generate All Photos'}
            </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dishes.map((dish) => (
               <ImageCard key={dish.id} dish={dish} onEdit={onEdit} />
            ))}
        </div>
    </div>
  );
};

export default ImageGallery;
