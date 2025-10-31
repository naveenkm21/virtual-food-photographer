
import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import MenuInput from './components/MenuInput';
import StyleSelector from './components/StyleSelector';
import ImageGallery from './components/ImageGallery';
import ImageEditorModal from './components/ImageEditorModal';
import { Dish, ImageStyle } from './types';
import { parseMenu, generateImage, editImage } from './services/geminiService';

function App() {
  const [menuText, setMenuText] = useState('');
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>(ImageStyle.BRIGHT_MODERN);
  const [isParsing, setIsParsing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [editingDish, setEditingDish] = useState<Dish | null>(null);

  const handleParseMenu = useCallback(async () => {
    setIsParsing(true);
    setError(null);
    try {
      const parsedDishes = await parseMenu(menuText);
      setDishes(parsedDishes.map(d => ({ ...d, id: uuidv4() })));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during parsing.');
    } finally {
      setIsParsing(false);
    }
  }, [menuText]);

  const handleGenerateImages = useCallback(async () => {
    setIsGenerating(true);
    setError(null);

    const generationPromises = dishes.map(async (dish) => {
        if (dish.imageUrl) return dish; // Skip if image already exists
        
        try {
            setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, isGenerating: true } : d));
            const imageUrl = await generateImage(dish.name, selectedStyle);
            setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, imageUrl, isGenerating: false } : d));
            return { ...dish, imageUrl, isGenerating: false };
        } catch (err) {
            console.error(`Failed to generate image for ${dish.name}:`, err);
            setError(`Failed to generate some images. Please try again.`);
            setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, isGenerating: false } : d));
            return { ...dish, isGenerating: false };
        }
    });

    await Promise.all(generationPromises);
    setIsGenerating(false);
  }, [dishes, selectedStyle]);
  
  const handleOpenEditor = (dish: Dish) => {
    setEditingDish(dish);
  };

  const handleCloseEditor = () => {
    setEditingDish(null);
  };
  
  const handleSaveEdit = (dishId: string, newImageUrl: string) => {
    setDishes(prevDishes => prevDishes.map(d => d.id === dishId ? {...d, imageUrl: newImageUrl} : d));
  };


  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl m-4 border border-gray-700 shadow-2xl">
            <MenuInput 
                menuText={menuText}
                setMenuText={setMenuText}
                onParse={handleParseMenu}
                isLoading={isParsing}
                hasDishes={dishes.length > 0}
            />
            {dishes.length > 0 && <hr className="border-gray-700 mx-8" />}
            <StyleSelector 
                selectedStyle={selectedStyle}
                setSelectedStyle={setSelectedStyle}
                disabled={dishes.length === 0 || isGenerating}
            />
        </div>
        
        {error && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            </div>
        )}

        {dishes.length > 0 && (
             <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl m-4 border border-gray-700 shadow-2xl">
                <ImageGallery 
                    dishes={dishes}
                    onGenerate={handleGenerateImages}
                    onEdit={handleOpenEditor}
                    isGenerating={isGenerating}
                    canGenerate={dishes.length > 0}
                />
            </div>
        )}
      </main>
       <ImageEditorModal 
          dish={editingDish}
          onClose={handleCloseEditor}
          onSave={handleSaveEdit}
          editImage={editImage}
      />
    </div>
  );
}

export default App;
