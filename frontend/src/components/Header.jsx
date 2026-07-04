import React from 'react';
import { Languages, Info } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Languages className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Marathi to Sign Language Translator
              </h1>
              <p className="text-sm text-gray-500">
                Convert Marathi text or voice to Indian Sign Language
              </p>
            </div>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Info className="w-5 h-5" />
            <span className="hidden md:inline">Help</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;