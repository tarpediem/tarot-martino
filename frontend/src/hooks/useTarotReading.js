import { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const useTarotReading = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reading, setReading] = useState(null);

  const createReading = async (question, spreadType) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/tarot/reading`, {
        question,
        spreadType
      });

      setReading(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors du tirage');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getCardDescription = async (cardId) => {
    try {
      const response = await axios.get(`${API_URL}/tarot/card/${cardId}`);
      return response.data;
    } catch (err) {
      console.error('Erreur lors de la récupération de la carte:', err);
      throw err;
    }
  };

  return {
    loading,
    error,
    reading,
    createReading,
    getCardDescription
  };
};
