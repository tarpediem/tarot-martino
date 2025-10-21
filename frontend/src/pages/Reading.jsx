import React, { useState } from 'react';
import { SpreadSelector } from '../components/SpreadSelector';
import { useTarotReading } from '../hooks/useTarotReading';

export const Reading = () => {
  const [question, setQuestion] = useState('');
  const [spreadType, setSpreadType] = useState('');
  const { loading, error, reading, createReading } = useTarotReading();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question || !spreadType) return;

    await createReading(question, spreadType);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-purple-900">
        Consultation Tarot de Marseille
      </h1>

      {!reading ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-lg font-semibold mb-2">
              Posez votre question
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Quelle question souhaitez-vous poser au Tarot ?"
              className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              rows={4}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-semibold mb-4">
              Choisissez votre tirage
            </label>
            <SpreadSelector
              selected={spreadType}
              onSelect={setSpreadType}
            />
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !question || !spreadType}
            className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Tirage en cours...' : 'Consulter le Tarot'}
          </button>
        </form>
      ) : (
        <div className="space-y-8">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Votre question :</h2>
            <p className="text-gray-700">{reading.question}</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Cartes tirées :</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
              {reading.cards.map((card, index) => (
                <div key={index} className="text-center">
                  <div className="w-full aspect-[2/3] bg-gradient-to-br from-purple-200 to-purple-300 rounded-lg shadow-lg mb-2 flex items-center justify-center">
                    <p className="text-sm text-purple-800 font-semibold px-2">
                      Image requise:<br/>{card.fileName}
                    </p>
                  </div>
                  <p className="font-semibold text-sm">{card.name}</p>
                  <p className="text-xs text-gray-600">{card.position.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Interprétation :</h2>
            <div className="prose max-w-none whitespace-pre-wrap">
              {reading.interpretation}
            </div>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700"
          >
            Nouvelle consultation
          </button>
        </div>
      )}
    </div>
  );
};
