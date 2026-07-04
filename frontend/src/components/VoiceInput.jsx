import React, { useState, useEffect } from 'react';
import { Volume2, Loader2, StopCircle } from 'lucide-react';

const VoiceInput = ({ isRecording, onStartRecording, onStopRecording, loading, recognizedText }) => {
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full py-8">
      <button
        onClick={isRecording ? onStopRecording : onStartRecording}
        disabled={loading}
        className={`w-32 h-32 rounded-full flex items-center justify-center transition-all shadow-lg ${
          isRecording
            ? 'bg-red-500 hover:bg-red-600 animate-pulse'
            : 'bg-indigo-600 hover:bg-indigo-700'
        } disabled:bg-gray-300 disabled:cursor-not-allowed`}
      >
        {loading ? (
          <Loader2 className="w-12 h-12 text-white animate-spin" />
        ) : isRecording ? (
          <StopCircle className="w-12 h-12 text-white" />
        ) : (
          <Volume2 className="w-12 h-12 text-white" />
        )}
      </button>

      <div className="mt-6 text-center">
        {isRecording && (
          <div className="mb-2">
            <span className="text-2xl font-mono text-red-600">
              {formatTime(recordingTime)}
            </span>
          </div>
        )}
        
        <p className="text-gray-600 font-medium">
          {loading
            ? 'Processing...'
            : isRecording
            ? 'Recording... Click to stop'
            : 'Click to start recording'}
        </p>
        
        {!isRecording && !loading && (
          <p className="text-sm text-gray-400 mt-2">
            Speak in Marathi
          </p>
        )}
      </div>

      {recognizedText && (
        <div className="mt-6 max-w-md">
          <p className="text-sm text-gray-500 mb-2">Recognized Text:</p>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-gray-700">{recognizedText}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceInput;