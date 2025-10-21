import express from 'express';
import { createReading, getCardDescription } from '../controllers/tarotController.js';

const router = express.Router();

// Créer un nouveau tirage
router.post('/reading', createReading);

// Obtenir la description d'une carte
router.get('/card/:cardId', getCardDescription);

export default router;
