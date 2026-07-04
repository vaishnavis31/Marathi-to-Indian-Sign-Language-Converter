import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

const TranslationDisplay = ({ originalText, translatedText }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {originalText && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-600">Original (Marathi)</h3>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-gray-700">{originalText}</p>
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-600">Translation (English)</h3>
          {translatedText && (
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-700 text-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 min-h-32">
          {translatedText ? (
            <p className="text-gray-700 text-lg">{translatedText}</p>
          ) : (
            <p className="text-gray-400">Translation will appear here...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TranslationDisplay;