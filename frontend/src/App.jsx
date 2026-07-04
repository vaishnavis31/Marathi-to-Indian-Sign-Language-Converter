import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Mic, RotateCcw, Send, Video } from 'lucide-react';
import { translateText, translateVoice } from './services/api';

const getVideoPath = (token) => `/videos/${String(token || '').toLowerCase().trim()}.mp4`;

const useAudioRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
      },
    });

    const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
    chunksRef.current = [];
    streamRef.current = stream;
    recorderRef.current = recorder;

    recorder.ondataavailable = (event) => {
      if (event.data?.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.start(150);
    setIsRecording(true);
  };

  const stopRecording = () =>
    new Promise((resolve, reject) => {
      const recorder = recorderRef.current;
      if (!recorder || recorder.state === 'inactive') {
        reject(new Error('No active recording'));
        return;
      }

      recorder.onstop = () => {
        streamRef.current?.getTracks().forEach((track) => track.stop());
        setIsRecording(false);

        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        chunksRef.current = [];
        recorderRef.current = null;
        streamRef.current = null;

        if (blob.size < 1000) {
          reject(new Error('Recording is too short'));
          return;
        }

        resolve(blob);
      };

      recorder.stop();
    });

  return { isRecording, startRecording, stopRecording };
};

function App() {
  const [inputText, setInputText] = useState('');
  const [originalText, setOriginalText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [tokens, setTokens] = useState([]);
  const [allTokens, setAllTokens] = useState([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [missingVideos, setMissingVideos] = useState({});
  const videoRefs = useRef([]);
  const { isRecording, startRecording, stopRecording } = useAudioRecorder();

  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, tokens.length);
    setCurrentVideoIndex(0);
    setIsPlaying(tokens.length > 0);
    setMissingVideos({});
  }, [tokens]);

  useEffect(() => {
    if (!isPlaying) return;

    const video = videoRefs.current[currentVideoIndex];
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, [currentVideoIndex, isPlaying]);

  const applyResult = (data, fallbackOriginal = '') => {
    setOriginalText(data.originalText || fallbackOriginal);
    setTranslatedText(data.translatedText || '');
    setTokens(data.tokens || []);
    setAllTokens(data.allTokens || []);
  };

  const submitText = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setError('');

    try {
      const data = await translateText(inputText, 'mr', 'en');
      applyResult(data, inputText);
    } catch (err) {
      setError(err.message || 'Translation failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = async () => {
    setError('');

    if (!isRecording) {
      try {
        await startRecording();
      } catch {
        setError('Microphone access was blocked or unavailable.');
      }
      return;
    }

    setLoading(true);
    setStatus('Processing audio...');

    try {
      const audioBlob = await stopRecording();
      setStatus('Converting speech...');
      const data = await translateVoice(audioBlob, 'mr-IN');
      setInputText(data.originalText || '');
      applyResult(data);
    } catch (err) {
      setError(err.message || 'Voice translation failed');
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  const handleVideoEnded = () => {
    if (currentVideoIndex < tokens.length - 1) {
      setCurrentVideoIndex((index) => index + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const handleVideoMissing = (index) => {
    if (index !== currentVideoIndex) return;

    setMissingVideos((current) => ({ ...current, [index]: true }));
    window.setTimeout(() => {
      if (index === currentVideoIndex) {
        handleVideoEnded();
      }
    }, 900);
  };

  const replay = () => {
    setCurrentVideoIndex(0);
    setIsPlaying(tokens.length > 0);
  };

  const clearResults = () => {
    setInputText('');
    setOriginalText('');
    setTranslatedText('');
    setTokens([]);
    setAllTokens([]);
    setCurrentVideoIndex(0);
    setIsPlaying(false);
    setError('');
  };

  const hasResult = translatedText || tokens.length > 0;
  const currentToken = tokens[currentVideoIndex];

  return (
    <main className="min-h-screen bg-white text-slate-950 flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {hasResult ? (
          <div className="w-full max-w-4xl space-y-6">
            {tokens.length > 0 && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                      Sign sequence
                    </p>
                    <h1 className="text-2xl font-bold text-amber-950">{currentToken}</h1>
                  </div>
                  <button
                    type="button"
                    onClick={replay}
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-amber-800 px-4 text-sm font-semibold text-white hover:bg-amber-900"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Replay
                  </button>
                </div>

                <div className="flex min-h-80 items-center justify-center rounded-md bg-white p-4">
                  {tokens.map((token, index) => (
                    <div
                      key={`${token}-${index}`}
                      className={index === currentVideoIndex ? 'block w-full' : 'hidden'}
                    >
                      <video
                        ref={(element) => {
                          videoRefs.current[index] = element;
                        }}
                        src={getVideoPath(token)}
                        playsInline
                        muted
                        preload="auto"
                        onEnded={handleVideoEnded}
                        onError={() => handleVideoMissing(index)}
                        className={`mx-auto max-h-[55vh] max-w-full rounded-md border border-amber-200 object-contain ${
                          missingVideos[index] ? 'hidden' : 'block'
                        }`}
                      />
                      {missingVideos[index] && (
                        <div className="mx-auto flex min-h-64 max-w-md flex-col items-center justify-center rounded-md border border-dashed border-amber-300 bg-amber-50 p-8 text-center">
                          <p className="text-sm font-medium text-amber-700">No video found for</p>
                          <p className="mt-2 text-3xl font-bold text-amber-950">{token}</p>
                        </div>
                      )}
                      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500">
                        <Video className="h-4 w-4" />
                        <span>
                          {index + 1} of {tokens.length}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {originalText && (
                <div className="rounded-lg border border-amber-100 bg-amber-50 p-5">
                  <p className="mb-2 text-sm font-medium text-amber-700">Original Marathi</p>
                  <p className="text-2xl font-bold text-amber-950">{originalText}</p>
                </div>
              )}

              {translatedText && (
                <div className="rounded-lg bg-amber-800 p-5 text-white">
                  <p className="mb-2 text-sm font-medium text-amber-100">English translation</p>
                  <p className="text-2xl font-bold">{translatedText}</p>
                </div>
              )}
            </div>

            {tokens.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="mb-3 text-sm font-medium text-slate-600">Playable tokens</p>
                <div className="flex flex-wrap gap-2">
                  {tokens.map((token, index) => (
                    <button
                      key={`${token}-token-${index}`}
                      type="button"
                      onClick={() => {
                        setCurrentVideoIndex(index);
                        setIsPlaying(true);
                      }}
                      className={`rounded-md px-3 py-2 text-sm font-semibold ${
                        index === currentVideoIndex
                          ? 'bg-amber-800 text-white'
                          : 'bg-amber-100 text-amber-950 hover:bg-amber-200'
                      }`}
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {allTokens.length > tokens.length && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <p className="mb-3 text-sm font-medium text-slate-600">All translated words</p>
                <div className="flex flex-wrap gap-2">
                  {allTokens.map((token, index) => (
                    <span key={`${token}-all-${index}`} className="rounded-md bg-white px-3 py-2 text-sm text-slate-700">
                      {token}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={clearResults}
              className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Clear
            </button>
          </div>
        ) : (
          <div className="max-w-xl text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-lg bg-amber-100">
              <Video className="h-10 w-10 text-amber-800" />
            </div>
            <h1 className="text-3xl font-bold text-slate-950">Marathi to Indian Sign Language</h1>
            <p className="mt-3 text-slate-600">Enter Marathi classroom phrases and play the matching sign videos.</p>
          </div>
        )}
      </section>

      <section className="sticky bottom-0 border-t border-slate-200 bg-white/95 px-4 py-5 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-lg border border-amber-800 bg-amber-50 p-2 shadow-sm">
          <input
            type="text"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                submitText();
              }
            }}
            placeholder="मराठीत टाइप करा..."
            disabled={loading || isRecording}
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-amber-950 outline-none placeholder:text-amber-700"
          />
          <button
            type="button"
            onClick={submitText}
            disabled={loading || isRecording || !inputText.trim()}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-amber-800 text-white hover:bg-amber-900 disabled:bg-amber-300"
            title="Translate"
          >
            {loading && !isRecording ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={toggleVoice}
            disabled={loading && !isRecording}
            className={`flex h-11 w-11 items-center justify-center rounded-md text-white ${
              isRecording ? 'bg-red-600' : 'bg-slate-900 hover:bg-slate-800'
            } disabled:bg-slate-300`}
            title={isRecording ? 'Stop recording' : 'Start recording'}
          >
            <Mic className="h-5 w-5" />
          </button>
        </div>

        {(error || status || isRecording) && (
          <div className="mx-auto mt-3 flex max-w-3xl items-center gap-2 text-sm">
            {error ? <AlertCircle className="h-4 w-4 text-red-600" /> : <Loader2 className="h-4 w-4 animate-spin text-amber-800" />}
            <span className={error ? 'text-red-700' : 'text-slate-600'}>{error || (isRecording ? 'Recording...' : status)}</span>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
