
import React from 'react';
import { Spinner } from './Spinner';

interface MenuInputProps {
  menuText: string;
  setMenuText: (text: string) => void;
  onParse: () => void;
  isLoading: boolean;
  hasDishes: boolean;
}

const MenuInput: React.FC<MenuInputProps> = ({ menuText, setMenuText, onParse, isLoading, hasDishes }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <label htmlFor="menu-input" className="block text-lg font-medium text-gray-300 mb-2">
        1. Paste Your Menu
      </label>
      <textarea
        id="menu-input"
        rows={10}
        className="w-full bg-gray-800 border-2 border-gray-600 rounded-lg p-4 text-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition duration-200"
        placeholder="e.g.,&#10;Margherita Pizza - Classic pizza with fresh mozzarella, tomatoes, and basil.&#10;Spaghetti Carbonara - Creamy pasta with pancetta and parmesan cheese."
        value={menuText}
        onChange={(e) => setMenuText(e.target.value)}
        disabled={isLoading || hasDishes}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onParse}
          disabled={isLoading || !menuText || hasDishes}
          className="flex items-center justify-center bg-amber-600 hover:bg-amber-700 disabled:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg transition duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
        >
          {isLoading ? <><Spinner /> Parsing...</> : hasDishes ? 'Menu Parsed' : 'Parse Menu'}
        </button>
      </div>
    </div>
  );
};

export default MenuInput;
