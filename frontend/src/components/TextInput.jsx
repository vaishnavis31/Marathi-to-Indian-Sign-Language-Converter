import React from 'react';
import { Send, Loader2, X } from 'lucide-react';

const TextInput = ({ value, onChange, onSubmit, loading, onClear }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      onSubmit();
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="मराठीमध्ये टाइप करा... (Type in Marathi)&#10;&#10;Press Ctrl+Enter to translate"
          className="w-full h-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-lg"
          disabled={loading}
        />
      </div>

      <div className="mt-4 flex space-x-3">
        <button
          onClick={onSubmit}
          disabled={loading || !value.trim()}
          className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Translating...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Translate
            </>
          )}
        </button>

        {value && !loading && (
          <button
            onClick={onClear}
            className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="mt-2 text-xs text-gray-500 text-right">
        {value.length} characters
      </div>
    </div>
  );
};

export default TextInput;