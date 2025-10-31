
import React from 'react';

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex items-center">
        <CameraIcon />
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Virtual Food Photographer
        </h1>
      </div>
       <p className="max-w-7xl mx-auto mt-2 text-gray-400 pl-11">
        Turn your menu into a stunning, professional photoshoot with AI.
      </p>
    </header>
  );
};

export default Header;
