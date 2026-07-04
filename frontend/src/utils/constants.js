export const INPUT_MODES = {
  TEXT: 'text',
  VOICE: 'voice'
};

export const LANGUAGES = {
  MARATHI: 'marathi',
  ENGLISH: 'english'
};

export const GESTURE_DURATION = 2000; // milliseconds

export const API_ENDPOINTS = {
  TRANSLATE: '/translate',
  TRANSLATE_VOICE: '/translate-voice',
  GET_GESTURE: '/gesture'
};

export const ERROR_MESSAGES = {
  MICROPHONE_ACCESS: 'Unable to access microphone. Please check permissions.',
  TRANSLATION_FAILED: 'Translation failed. Please try again.',
  SERVER_ERROR: 'Server error. Please check if the backend is running.',
  NO_INPUT: 'Please provide input text or record voice.',
  RECORDING_FAILED: 'Recording failed. Please try again.'
};

export const STOP_WORDS = [
  'is', 'are', 'was', 'were', 'the', 'a', 'an', 'to', 'of', 'in', 'on', 'at'
];