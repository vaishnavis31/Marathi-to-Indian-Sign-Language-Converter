import React from 'react';
import { FileText, Volume2 } from 'lucide-react';

const LanguageToggle = ({ mode, onModeChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Select Input Mode
      </h2>
      
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onModeChange('text')}
          className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 transition-all ${
            mode === 'text'
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
          }`}
        >
          <FileText className="w-8 h-8 mb-2" />
          <span className="font-medium">Text Input</span>
          <span className="text-xs mt-1">Type in Marathi</span>
        </button>

        <button
          onClick={() => onModeChange('voice')}
          className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 transition-all ${
            mode === 'voice'
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
          }`}
        >
          <Volume2 className="w-8 h-8 mb-2" />
          <span className="font-medium">Voice Input</span>
          <span className="text-xs mt-1">Speak in Marathi</span>
        </button>
      </div>
    </div>
  );
};

export default LanguageToggle;