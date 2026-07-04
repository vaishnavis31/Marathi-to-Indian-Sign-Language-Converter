import React from 'react';
import { Tag } from 'lucide-react';

const TokenDisplay = ({ tokens }) => {
  if (!tokens || tokens.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Tag className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Processed Tokens
        </h3>
        <span className="ml-auto text-sm text-gray-500">
          {tokens.length} token{tokens.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {tokens.map((token, idx) => (
          <div
            key={idx}
            className="group relative"
          >
            <span className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow">
              {token}
            </span>
            <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Token {idx + 1}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>These tokens will be mapped to sign language gestures</p>
      </div>
    </div>
  );
};

export default TokenDisplay;