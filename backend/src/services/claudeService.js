import Anthropic from '@anthropic-ai/sdk';

class ClaudeService {
  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  /**
   * Génère une interprétation basée sur les cartes tirées
   */
  async interpretReading(cards, question, spreadType) {
    // Préparer les images des cartes en base64
    const cardImages = cards.map(card => ({
      type: "image",
      source: {
        type: "base64",
        media_type: card.fileName.endsWith('.png') ? "image/png" : "image/jpeg",
        data: card.imageBase64
      }
    }));

    // Construire le prompt système
    const systemPrompt = `Tu es un expert en tarologie, spécialisé dans le Tarot de Marseille.
Tu dois fournir des interprétations profondes, nuancées et personnalisées basées sur :
- Les cartes tirées et leur position dans le tirage
- La question posée par le consultant
- Le type de tirage utilisé
- Les symboles et la symbolique traditionnelle du Tarot de Marseille

Ton style doit être :
- Bienveillant et encourageant
- Précis et structuré
- Évocateur sans être dogmatique
- Adapté au niveau de connaissance du consultant`;

    // Construire le message utilisateur
    const userMessage = [
      {
        type: "text",
        text: `Type de tirage : ${spreadType}
Question du consultant : "${question}"

Voici les cartes tirées dans l'ordre. Analyse chaque carte selon sa position dans le tirage, puis fournis une synthèse globale.

Structure ta réponse ainsi :
1. Analyse de chaque carte (nom, symbolique, signification dans sa position)
2. Synthèse du tirage
3. Conseils pratiques
4. Message final encourageant`
      },
      ...cardImages
    ];

    try {
      const response = await this.client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        messages: [
          {
            role: "user",
            content: userMessage
          }
        ],
        system: systemPrompt
      });

      return response.content[0].text;
    } catch (error) {
      console.error('Erreur lors de l\'appel à Claude:', error);
      throw error;
    }
  }

  /**
   * Obtenir une description d'une carte spécifique
   */
  async getCardDescription(cardImageBase64, cardName, mediaType = "image/jpeg") {
    try {
      const response = await this.client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Décris brièvement cette carte du Tarot de Marseille : ${cardName}.
Mentionne ses symboles principaux et sa signification générale en 2-3 phrases.`
              },
              {
                type: "image",
                source: {
                  type: "base64",
                  media_type: mediaType,
                  data: cardImageBase64
                }
              }
            ]
          }
        ]
      });

      return response.content[0].text;
    } catch (error) {
      console.error('Erreur lors de la description de la carte:', error);
      throw error;
    }
  }
}

export default new ClaudeService();
