import React from 'react';

const spreads = [
  {
    id: 'tirage-simple',
    name: 'Tirage Simple',
    description: 'Une seule carte pour une réponse directe',
    cardCount: 1
  },
  {
    id: 'tirage-trois-cartes',
    name: 'Tirage à 3 Cartes',
    description: 'Passé, Présent, Futur',
    cardCount: 3
  },
  {
    id: 'tirage-croix',
    name: 'Tirage en Croix',
    description: 'Analyse approfondie de la situation',
    cardCount: 5
  },
  {
    id: 'tirage-relationnel',
    name: 'Tirage Relationnel',
    description: 'Pour les questions de couple et relations',
    cardCount: 5
  }
];

export const SpreadSelector = ({ onSelect, selected }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      {spreads.map(spread => (
        <button
          key={spread.id}
          onClick={() => onSelect(spread.id)}
          className={`p-6 rounded-lg border-2 transition-all text-left ${
            selected === spread.id
              ? 'border-purple-600 bg-purple-50'
              : 'border-gray-200 hover:border-purple-300'
          }`}
        >
          <h3 className="font-bold text-lg mb-2">{spread.name}</h3>
          <p className="text-gray-600 text-sm mb-2">{spread.description}</p>
          <p className="text-purple-600 text-xs">
            {spread.cardCount} carte{spread.cardCount > 1 ? 's' : ''}
          </p>
        </button>
      ))}
    </div>
  );
};
