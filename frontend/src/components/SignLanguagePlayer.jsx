import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

const SignLanguagePlayer = ({ gestures }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  useEffect(() => {
    if (!isPlaying || !gestures || gestures.length === 0) return;

    const duration = 2000 / playbackSpeed;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= gestures.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, duration);

    return () => clearInterval(interval);
  }, [isPlaying, gestures, playbackSpeed]);

  const handlePlayPause = () => {
    if (currentIndex >= gestures.length - 1 && !isPlaying) {
      setCurrentIndex(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handlePrevious = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
    setIsPlaying(false);
  };

  const handleNext = () => {
    setCurrentIndex(Math.min(gestures.length - 1, currentIndex + 1));
    setIsPlaying(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsPlaying(false);
  };

  if (!gestures || gestures.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-12 text-center">
        <p className="text-gray-500">No gestures to display</p>
      </div>
    );
  }

  const currentGesture = gestures[currentIndex];
  const progress = ((currentIndex + 1) / gestures.length) * 100;

  return (
    <div className="space-y-6">
      {/* Animation Display */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-8 min-h-96 flex flex-col items-center justify-center border-2 border-indigo-100">
        <div className="text-center">
          {/* Avatar Placeholder */}
          <div className="w-64 h-64 bg-white rounded-lg shadow-lg flex items-center justify-center mb-6 relative overflow-hidden">
            <div className="text-8xl">🧑</div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/10 to-transparent h-16"></div>
          </div>

          {/* Gesture Info */}
          <div className="space-y-2">
            <p className="text-3xl font-bold text-gray-800">
              {currentGesture.gesture}
            </p>
            <p className="text-gray-500">
              Gesture {currentIndex + 1} of {gestures.length}
            </p>
            {currentGesture.description && (
              <p className="text-sm text-gray-600 mt-2">
                {currentGesture.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={handleReset}
          className="p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
          title="Previous"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button
          onClick={handlePlayPause}
          className="p-4 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors shadow-lg"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-1" />
          )}
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === gestures.length - 1}
          className="p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
          title="Next"
        >
          <SkipForward className="w-5 h-5" />
        </button>

        <select
          value={playbackSpeed}
          onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
          className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
        >
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={1.5}>1.5x</option>
          <option value={2}>2x</option>
        </select>
      </div>

      {/* Gesture Timeline */}
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h4 className="text-sm font-semibold text-gray-600 mb-3">Gesture Sequence</h4>
        <div className="flex overflow-x-auto space-x-2 pb-2">
          {gestures.map((gesture, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx);
                setIsPlaying(false);
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                idx === currentIndex
                  ? 'bg-indigo-600 text-white shadow-md'
                  : idx < currentIndex
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div className="text-xs text-center mb-1">{idx + 1}</div>
              <div>{gesture.gesture}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SignLanguagePlayer;