const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

export const translateText = async (text, inputLang = 'mr', outputLang = 'en') => {
  try {
    console.log('Calling API:', `${API_BASE_URL}/api/translate`);
    
    const response = await fetch(`${API_BASE_URL}/api/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        text: text,
        src_language: inputLang,
        dest_language: outputLang
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Translation failed' }));
      throw new Error(errorData.error || 'Translation failed');
    }

    const data = await response.json();
    console.log('Translation response:', data);
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const translateVoice = async (audioBlob, language = 'mr-IN') => {
  try {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');
    formData.append('language', language);

    console.log('Calling API:', `${API_BASE_URL}/api/speech-to-text`);

    const response = await fetch(`${API_BASE_URL}/api/speech-to-text`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Voice translation failed' }));
      throw new Error(errorData.error || 'Voice translation failed');
    }

    const data = await response.json();
    console.log('Voice translation response:', data);
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const tokenizeText = async (text, language = 'mr', removeStopWords = true) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tokenize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        text: text,
        language: language,
        remove_stop_words: removeStopWords
      }),
    });

    if (!response.ok) {
      throw new Error('Tokenization failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const data = await response.json();
    return data.status === 'healthy';
  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;
  }
};