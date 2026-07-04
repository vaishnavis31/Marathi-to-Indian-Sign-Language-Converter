import { useState, useCallback } from 'react';
import { translateText, translateVoice } from '../services/api';

export const useTranslation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const translate = useCallback(async (input, type = 'text') => {
    setLoading(true);
    setError(null);

    try {
      let data;
      if (type === 'text') {
        data = await translateText(input);
      } else {
        data = await translateVoice(input);
      }
      
      setResult(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setResult(null);
  }, []);

  return {
    loading,
    error,
    result,
    translate,
    reset
  };
};