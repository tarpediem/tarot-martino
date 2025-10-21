import claudeService from '../services/claudeService.js';
import tarotService from '../services/tarotService.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createReading = async (req, res) => {
  try {
    const { question, spreadType } = req.body;

    // Valider les entrées
    if (!question || !spreadType) {
      return res.status(400).json({
        error: 'Question et type de tirage requis'
      });
    }

    // Obtenir le nombre de cartes selon le tirage
    const positions = tarotService.getSpreadPositions(spreadType);
    const cardCount = positions.length;

    // Tirer les cartes
    const drawnCards = tarotService.drawCards(cardCount);

    // Charger les images et convertir en base64
    const imagesPath = path.join(__dirname, '../../public/images/cartes');
    const cardsWithImages = drawnCards.map((card, index) => ({
      ...card,
      position: positions[index],
      imageBase64: tarotService.loadCardImage(card, imagesPath)
    }));

    // Générer l'interprétation avec Claude
    const interpretation = await claudeService.interpretReading(
      cardsWithImages,
      question,
      spreadType
    );

    // Préparer la réponse (sans les données base64 pour économiser la bande passante)
    const response = {
      readingId: Date.now().toString(),
      question,
      spreadType,
      cards: cardsWithImages.map(card => ({
        id: card.id,
        name: card.name,
        position: card.position,
        fileName: card.fileName
      })),
      interpretation,
      createdAt: new Date()
    };

    res.json(response);

  } catch (error) {
    console.error('Erreur lors de la création du tirage:', error);
    res.status(500).json({
      error: 'Erreur lors de la génération du tirage',
      details: error.message
    });
  }
};

export const getCardDescription = async (req, res) => {
  try {
    const { cardId } = req.params;

    const card = tarotService.deck.find(c => c.id === parseInt(cardId));

    if (!card) {
      return res.status(404).json({ error: 'Carte non trouvée' });
    }

    const imagesPath = path.join(__dirname, '../../public/images/cartes');
    const imageBase64 = tarotService.loadCardImage(card, imagesPath);

    const mediaType = card.fileName.endsWith('.png') ? 'image/png' : 'image/jpeg';
    const description = await claudeService.getCardDescription(
      imageBase64,
      card.name,
      mediaType
    );

    res.json({
      card: {
        id: card.id,
        name: card.name
      },
      description
    });

  } catch (error) {
    console.error('Erreur lors de la description de la carte:', error);
    res.status(500).json({
      error: 'Erreur lors de la récupération de la description'
    });
  }
};
