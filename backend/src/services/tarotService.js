import fs from 'fs';
import path from 'path';

class TarotService {
  constructor() {
    // Définition des 78 cartes du Tarot de Marseille
    this.deck = this.initializeDeck();
  }

  initializeDeck() {
    const arcanesMajeurs = [
      { id: 0, name: 'Le Mat', fileName: 'le-mat.jpg' },
      { id: 1, name: 'Le Bateleur', fileName: 'le-bateleur.jpg' },
      { id: 2, name: 'La Papesse', fileName: 'la-papesse.jpg' },
      { id: 3, name: "L'Impératrice", fileName: 'l-imperatrice.jpg' },
      { id: 4, name: "L'Empereur", fileName: 'l-empereur.jpg' },
      { id: 5, name: 'Le Pape', fileName: 'le-pape.jpg' },
      { id: 6, name: "L'Amoureux", fileName: 'l-amoureux.jpg' },
      { id: 7, name: 'Le Chariot', fileName: 'le-chariot.jpg' },
      { id: 8, name: 'La Justice', fileName: 'la-justice.jpg' },
      { id: 9, name: "L'Hermite", fileName: 'l-hermite.jpg' },
      { id: 10, name: 'La Roue de Fortune', fileName: 'la-roue-de-fortune.jpg' },
      { id: 11, name: 'La Force', fileName: 'la-force.jpg' },
      { id: 12, name: 'Le Pendu', fileName: 'le-pendu.jpg' },
      { id: 13, name: "L'arcane sans nom", fileName: 'arcane-xiii.jpg' },
      { id: 14, name: 'Tempérance', fileName: 'temperance.jpg' },
      { id: 15, name: 'Le Diable', fileName: 'le-diable.jpg' },
      { id: 16, name: 'La Maison Dieu', fileName: 'la-maison-dieu.jpg' },
      { id: 17, name: "L'Étoile", fileName: 'l-etoile.jpg' },
      { id: 18, name: 'La Lune', fileName: 'la-lune.jpg' },
      { id: 19, name: 'Le Soleil', fileName: 'le-soleil.jpg' },
      { id: 20, name: 'Le Jugement', fileName: 'le-jugement.jpg' },
      { id: 21, name: 'Le Monde', fileName: 'le-monde.jpg' }
    ];

    // Arcanes mineurs
    const couleurs = ['batons', 'coupes', 'epees', 'deniers'];
    const couleursDisplay = ['Bâtons', 'Coupes', 'Épées', 'Deniers'];
    const valeurs = ['as', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'valet', 'cavalier', 'reine', 'roi'];
    const valeursDisplay = ['As', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Valet', 'Cavalier', 'Reine', 'Roi'];

    const arcanesMineurs = [];
    let id = 22;

    couleurs.forEach((couleur, couleurIndex) => {
      valeurs.forEach((valeur, valeurIndex) => {
        arcanesMineurs.push({
          id: id++,
          name: `${valeursDisplay[valeurIndex]} de ${couleursDisplay[couleurIndex]}`,
          fileName: `${valeur}-de-${couleur}.jpg`
        });
      });
    });

    return [...arcanesMajeurs, ...arcanesMineurs];
  }

  /**
   * Mélange le deck et tire un nombre spécifique de cartes
   */
  drawCards(count) {
    const shuffled = [...this.deck].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  /**
   * Obtenir les positions pour différents types de tirages
   */
  getSpreadPositions(spreadType) {
    const spreads = {
      'tirage-simple': [
        { position: 1, meaning: 'La réponse' }
      ],
      'tirage-trois-cartes': [
        { position: 1, meaning: 'Passé' },
        { position: 2, meaning: 'Présent' },
        { position: 3, meaning: 'Futur' }
      ],
      'tirage-croix': [
        { position: 1, meaning: 'La situation actuelle' },
        { position: 2, meaning: 'Les obstacles' },
        { position: 3, meaning: 'Les atouts' },
        { position: 4, meaning: 'Le passé récent' },
        { position: 5, meaning: "L'issue probable" }
      ],
      'tirage-relationnel': [
        { position: 1, meaning: 'Vous' },
        { position: 2, meaning: "L'autre" },
        { position: 3, meaning: 'La relation' },
        { position: 4, meaning: 'Les obstacles' },
        { position: 5, meaning: 'Le potentiel' }
      ]
    };

    return spreads[spreadType] || spreads['tirage-simple'];
  }

  /**
   * Charge l'image d'une carte et la convertit en base64
   */
  loadCardImage(card, imagesPath) {
    const imagePath = path.join(imagesPath, card.fileName);

    if (!fs.existsSync(imagePath)) {
      throw new Error(`Image non trouvée: ${imagePath}`);
    }

    const imageBuffer = fs.readFileSync(imagePath);
    return imageBuffer.toString('base64');
  }
}

export default new TarotService();
